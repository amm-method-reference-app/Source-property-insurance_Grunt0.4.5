/* Grunt 0.4.5 build for the PINS Quote Desk (2014-era profile). UNVERIFIED: plugin option names written from memory, never run.
 * grunt build  = jshint -> clean -> concat -> uglify -> cssmin -> copy index.html   (output goes to web/, which the PINS backend serves) */
module.exports = function (grunt) {
    'use strict';

    grunt.initConfig({
        pkg: grunt.file.readJSON('package.json'),

        jshint: {
            options: { jshintrc: '.jshintrc' },
            all: ['Gruntfile.js', 'src/js/*.js']
        },

        clean: { build: ['web'] },

        concat: {
            options: { separator: '\n' },
            dist: {
                src: ['src/js/rules.js', 'src/js/api.js', 'src/js/session.js', 'src/js/dom.js', 'src/js/ui.js', 'src/js/main.js'],
                dest: 'web/js/app.js'
            }
        },

        uglify: {
            dist: { files: { 'web/js/app.min.js': ['web/js/app.js'] } }
        },

        cssmin: {
            dist: { files: { 'web/css/app.css': ['src/css/app.css'] } }
        },

        copy: {
            html: { src: 'src/index.html', dest: 'web/index.html' }
        },

        watch: {
            files: ['src/**/*', 'Gruntfile.js'],
            tasks: ['build']
        }
    });

    grunt.loadNpmTasks('grunt-contrib-jshint');
    grunt.loadNpmTasks('grunt-contrib-clean');
    grunt.loadNpmTasks('grunt-contrib-concat');
    grunt.loadNpmTasks('grunt-contrib-uglify');
    grunt.loadNpmTasks('grunt-contrib-cssmin');
    grunt.loadNpmTasks('grunt-contrib-copy');
    grunt.loadNpmTasks('grunt-contrib-watch');

    grunt.registerTask('build', ['jshint', 'clean', 'concat', 'uglify', 'cssmin', 'copy']);
    grunt.registerTask('default', ['build']);
};
