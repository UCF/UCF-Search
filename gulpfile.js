const fs = require('fs');
const browserSync = require('browser-sync').create();
const gulp = require('gulp');
const autoprefixer = require('gulp-autoprefixer');
const cleanCSS = require('gulp-clean-css');
const rename = require('gulp-rename');
const sass = require('gulp-sass')(require('sass'));
const sassLint = require('gulp-sass-lint');
const sourcemap = require('gulp-sourcemaps');
const tsd = require('gulp-tsd');
const tsc = require('gulp-typescript');
const tslint = require('gulp-tslint');
const tsl = require('tslint');
const ts = require('typescript');
const uglify = require('gulp-uglify');
const merge = require('merge');


let config = {
  src: {
    scssPath: './src/scss',
    tsPath: './src/ts'
  },
  dist: {
    cssPath: './static/css',
    jsPath: './static/js',
    fontPath: './static/fonts'
  },
  packagesPath: './node_modules',
  sync: false,
  syncTarget: 'http://localhost/UCF-Search/'
};

/* eslint-disable no-sync */
if (fs.existsSync('./gulp-config.json')) {
  const overrides = JSON.parse(fs.readFileSync('./gulp-config.json'));
  config = merge(config, overrides);
}
/* eslint-enable no-sync */


//
// Helper functions
//

// Base SCSS linting function
function lintSCSS(src) {
  return gulp.src(src)
    .pipe(sassLint())
    .pipe(sassLint.format())
    .pipe(sassLint.failOnError());
}

// Base SCSS compile function
function buildCSS(src, dest) {
  dest = dest || config.dist.cssPath;

  return gulp.src(src)
    .pipe(sass({
      includePaths: [config.src.scssPath, config.packagesPath]
    })
      .on('error', sass.logError))
    .pipe(cleanCSS())
    .pipe(autoprefixer({
      // Supported browsers added in package.json ("browserslist")
      cascade: false
    }))
    .pipe(rename({
      extname: '.min.css'
    }))
    .pipe(gulp.dest(dest));
}

// Base TS linting function (with tslint).
function lintTS(src) {
  return gulp.src(src)
    .pipe(tslint({
      tslint: tsl,
      formatter: 'verbose'
    }))
    .pipe(tslint.report());
}

// BrowserSync reload function
function serverReload(done) {
  if (config.sync) {
    browserSync.reload();
  }
  done();
}

// BrowserSync serve function
function serverServe(done) {
  if (config.sync) {
    browserSync.init({
      proxy: {
        target: config.syncTarget
      }
    });
  }
  done();
}


//
// Installation of components/dependencies
//

// Athena Framework web font processing
gulp.task('move-components-athena-fonts', (done) => {
  gulp.src([`${config.packagesPath}/ucf-athena-framework/dist/fonts/**/*`])
    .pipe(gulp.dest(config.dist.fontPath));
  done();
});

// Athena Framework minified js processing
gulp.task('move-components-athena-js', (done) => {
  gulp.src([`${config.packagesPath}/ucf-athena-framework/dist/js/framework.min.js`])
    .pipe(gulp.dest(config.dist.jsPath));
  done();
});

// Font Awesome web font processing
gulp.task('move-components-fontawesome-fonts', (done) => {
  gulp.src([
    `${config.packagesPath}/@fortawesome/fontawesome-free/webfonts/fa-regular-*`,
    `${config.packagesPath}/@fortawesome/fontawesome-free/webfonts/fa-solid-*`,
  ])
    .pipe(gulp.dest(`${config.dist.fontPath}/font-awesome`));
  done();
});

// Run all component-related tasks
gulp.task('components', gulp.parallel(
  'move-components-athena-fonts',
  'move-components-athena-js',
  'move-components-fontawesome-fonts'
));


//
// CSS
//

// Lint all scss files
gulp.task('scss-lint', () => {
  return lintSCSS(`${config.src.scssPath}/**/*.scss`);
});

// Compile main stylesheet
gulp.task('scss-build', () => {
  return buildCSS(`${config.src.scssPath}/style.scss`);
});

// All css-related tasks
gulp.task('css', gulp.series('scss-lint', 'scss-build'));


//
// TypeScript
//

// Install/update typescript definitions
gulp.task('tsd', (done) => {
  tsd({
    command: 'reinstall',
    config: './tsd.json'
  }, done);
});

// Run tslint on ts files in src.tsPath
gulp.task('ts-lint', () => {
  return lintTS([`${config.src.tsPath}/**/*.ts`]);
});

// Concat and uglify ts files
gulp.task('ts-build', () => {
  const tsProject = tsc.createProject({
    module: 'commonjs',
    target: 'ES5',
    sortOutput: true,
    typescript: ts,
    outFile: 'ucfsearch.min.js'
  });

  return gulp.src(`${config.src.tsPath}/app.ts`)
    .pipe(sourcemap.init())
    .pipe(tsc(tsProject))
    .pipe(uglify())
    .pipe(sourcemap.write('/'))
    .pipe(gulp.dest(config.dist.jsPath));
});

// All ts-related tasks
gulp.task('ts', gulp.series('tsd', 'ts-lint', 'ts-build'));


//
// Rerun tasks when files change
//
gulp.task('watch', (done) => {
  serverServe(done);

  gulp.watch(`${config.src.scssPath}/**/*.scss`, gulp.series('css', serverReload));
  gulp.watch([`${config.src.tsPath}/**/*.ts`, `!${config.src.tsPath}/**/*.d.ts`], gulp.series('ts', serverReload));
  gulp.watch(['./**/*.php', './**/*.html'], gulp.series(serverReload));
});


//
// Default task
//
gulp.task('default', gulp.series('components', 'css', 'ts'));
