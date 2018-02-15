var browserSync = require('browser-sync').create(),
    gulp = require('gulp'),
    sass = require('gulp-sass'),
    minifyCss = require('gulp-minify-css'),
    notify = require('gulp-notify'),
    concat = require('gulp-concat'),
    uglify = require('gulp-uglify'),
    rename = require('gulp-rename'),
    jshint = require('gulp-jshint'),
    jshintStylish = require('jshint-stylish'),
    sourcemap = require('gulp-sourcemaps'),
    scsslint = require('gulp-scss-lint'),
    tsc = require('gulp-typescript-compiler'),
    tsd = require('gulp-tsd'),
    tslint = require('gulp-tslint'),
    merge = require('merge'),
    runSequence = require('run-sequence');

var configLocal = require('./gulp-config.json'),
  config = {
  sassPath: './src/scss',
  cssOutPath: './static/css',
  tsPath: './src/ts',
  jsOutPath: './static/js',
  fontPath: './static/fonts',
  packagesPath: './node_modules'
},
config = merge(config, configLocal);

//
// Installation of components/dependencies
//

// Copy Font Awesome files
gulp.task('move-components-fontawesome', function() {
  gulp.src(config.packagesPath + '/font-awesome/fonts/**/*')
   .pipe(gulp.dest(config.fontPath + '/font-awesome'));
});

// Athena Framework web font processing
gulp.task('move-components-athena-fonts', function() {
  return gulp.src([config.packagesPath + '/ucf-athena-framework/dist/fonts/**/*'])
    .pipe(gulp.dest(config.fontPath));
});

// Run all component-related tasks
gulp.task('components', [
  'move-components-fontawesome',
  'move-components-athena-fonts'
]);

gulp.task('tsd', function(callback) {
  tsd({
    command: 'reinstall',
    config: './tsd.json'
  }, callback);
});

gulp.task('ts-lint', function() {
  gulp.src(config.tsPath + '/**/*.ts')
    .pipe(tslint())
    .pipe(tslint.report('verbose'));
});

var tsCompile = function() {
  gulp.src(config.tsPath + '/app.ts', {read: false})
    .pipe(tsc({
      module: 'commonjs',
      target: 'ES5',
      sourcemap: false,
      logErrors: true,
      resolve: true
    }))
    .pipe(sourcemap.init())
    .pipe(concat('ucfsearch.min.js'))
    .pipe(uglify())
    .pipe(sourcemap.write('/'))
    .pipe(gulp.dest(config.jsOutPath));
};

gulp.task('ts-default', ['ts-lint'], tsCompile);

gulp.task('ts', ['ts-lint'], tsCompile);

gulp.task('scss-lint', function() {
  gulp.src(config.sassPath + '/*.scss')
    .pipe(scsslint());
});

var scssCompile = function() {
  gulp.src(config.sassPath + '/style.scss')
    .pipe(sass({
      includePaths: [config.sassPath, config.packagesPath]
    }).on('error', sass.logError))
    .pipe(minifyCss({compatibility: 'ie8'}))
    .pipe(rename('style.min.css'))
    .pipe(gulp.dest(config.cssOutPath));

  gulp.src(config.sassPath + '/ie.scss')
    .pipe(sass().on('error', sass.logError))
    .pipe(minifyCss({compatibility: 'ie7'}))
    .pipe(rename('ie.min.css'))
    .pipe(gulp.dest(config.cssOutPath))
    .pipe(browserSync.stream());
};

gulp.task('css-default', ['scss-lint'], scssCompile);

gulp.task('css', ['scss-lint'], scssCompile);

gulp.task('watch', function() {
  if (config.sync) {
    browserSync.init({
        proxy: {
          target: config.syncTarget
        }
    });
  }

  gulp.watch(config.sassPath + '/*.scss', ['css']);
  gulp.watch(config.tsPath + '/**/*.ts', ['ts']).on('change', browserSync.reload);
  gulp.watch('./**/*.html').on('change', browserSync.reload);
  gulp.watch('./**/*.php').on('change', browserSync.reload);
});

//
// Default task
//
gulp.task('default', function() {
  // Make sure 'components' completes before 'css' or 'js' are allowed to run
  runSequence('components', ['tsd', 'css-default', 'ts-default']);
});
