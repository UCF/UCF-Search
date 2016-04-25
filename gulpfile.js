var gulp = require('gulp'),
    sass = require('gulp-sass'),
    minifyCss = require('gulp-minify-css'),
    bless = require('gulp-bless'),
    notify = require('gulp-notify'),
    bower = require('gulp-bower'),
    concat = require('gulp-concat'),
    uglify = require('gulp-uglify'),
    rename = require('gulp-rename'),
    jshint = require('gulp-jshint'),
    jshintStylish = require('jshint-stylish'),
    scsslint = require('gulp-scss-lint');
    
var config = {
  sassPath: './src/scss',
  cssOutPath: './static/css',
  jsPath: './src/js',
  jsOutPath: './static/js',
  fontPath: './static/fonts',
  bowerPath: './src/components'
};

gulp.task('bower', function() {
  bower()
    .pipe(gulp.dest(config.bowerPath));  
});

gulp.task('files', ['bower'], function() {
  gulp.src(config.bowerPath + '/bootstrap-sass-official/assets/fonts/*/*')
    .pipe(gulp.dest(config.fontPath));
    
  gulp.src(config.bowerPath + '/font-awesome/fonts/*')
    .pipe(gulp.dest(config.fontPath + '/font-awesome')); 
});

gulp.task('scss-lint', function() {
  gulp.src(config.sassPath + '/*.scss')
    .pipe(scsslint()); 
});

var scssCompile = function() {
  gulp.src(config.sassPath + '/style.scss')
    .pipe(sass().on('error', sass.logError))
    .pipe(minifyCss({compatibility: 'ie8'}))
    .pipe(rename('style.min.css'))
    .pipe(bless())
    .pipe(gulp.dest(config.cssOutPath));
};

gulp.task('css-default', ['bower', 'files', 'scss-lint'], scssCompile);

gulp.task('css', ['scss-lint'], scssCompile);

gulp.task('jshint', function() {
  gulp.src(config.jsPath + '/*.js')
    .pipe(jshint())
    .pipe(jshint.reporter('jshint-stylish'))
    .pipe(jshint.reporter('fail')); 
});

var jsCompile = function() {
  var compile = [
    config.bowerPath + '/bootstrap-sass-official/assets/javascripts/bootstrap.js',
    config.jsPath + '/script.js'  
  ];
  
  gulp.src(compile)
    .pipe(concat('script.min.js'))
    .pipe(uglify())
    .pipe(gulp.dest(config.jsOutPath));
};

gulp.task('js-default', ['bower', 'files', 'jshint'], jsCompile);

gulp.task('js', ['jshint'], jsCompile);

gulp.task('watch', function() {
  gulp.watch(config.sassPath + '/*.scss', ['css']);
  gulp.watch(config.jsPath + '/*.js', ['js']); 
});

gulp.task('default', ['bower', 'files', 'css-default', 'js-default']);