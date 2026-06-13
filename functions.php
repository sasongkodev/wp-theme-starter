<?php
/**
 * WP Theme functions and definitions
 */

define('WP_THEME_VERSION', '1.0.0');

if (!function_exists('wp_theme_setup')) :
  function wp_theme_setup()
  {
    add_theme_support('title-tag');
    add_theme_support('post-thumbnails');
    add_theme_support('html5', ['search-form', 'comment-form', 'comment-list', 'gallery', 'caption', 'style', 'script']);
  }
endif;
add_action('after_setup_theme', 'wp_theme_setup');

function wp_theme_enqueue_assets()
{
  $dist = get_template_directory() . '/dist';
  $dist_uri = get_template_directory_uri() . '/dist';

  if (!file_exists($dist)) {
    return;
  }

  $manifest_path = $dist . '/.vite/manifest.json';

  if (!file_exists($manifest_path)) {
    return;
  }

  $manifest = json_decode(file_get_contents($manifest_path), true);

  if ($manifest === null) {
    return;
  }

  $entry = $manifest['src/main.jsx'] ?? null;

  if (!$entry) {
    return;
  }

  if (isset($entry['css'])) {
    foreach ($entry['css'] as $css_file) {
      wp_enqueue_style('wp-theme', $dist_uri . '/' . $css_file, [], WP_THEME_VERSION);
    }
  }

  $deps = [];
  if (isset($entry['imports'])) {
    foreach ($entry['imports'] as $import) {
      if (isset($manifest[$import])) {
        wp_enqueue_script('wp-theme-' . sanitize_title($import), $dist_uri . '/' . $manifest[$import]['file'], [], WP_THEME_VERSION, true);
        $deps[] = 'wp-theme-' . sanitize_title($import);
      }
    }
  }

  wp_enqueue_script('wp-theme', $dist_uri . '/' . $entry['file'], $deps, WP_THEME_VERSION, true);
}

add_action('wp_enqueue_scripts', 'wp_theme_enqueue_assets');
