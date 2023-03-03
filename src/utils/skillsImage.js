import gcp from '../assets/svg/skills/gcp.svg'
import html from '../assets/svg/skills/html.svg'
import photoshop from '../assets/svg/skills/photoshop.svg'
import illustrator from '../assets/svg/skills/illustrator.svg'
import docker from '../assets/svg/skills/docker.svg'
import adobeXd from '../assets/svg/skills/adobe-xd.svg'
import afterEffects from '../assets/svg/skills/after-effects.svg'
import css from '../assets/svg/skills/css.svg'
import angular from '../assets/svg/skills/angular.svg'
import javascript from '../assets/svg/skills/javascript.svg'
import nextJS from '../assets/svg/skills/nextJS.svg'
import nodeJS from '../assets/svg/skills/nodeJS.svg'
import nuxtJS from '../assets/svg/skills/nuxtJS.svg'
import react from '../assets/svg/skills/react.svg'
import svelte from '../assets/svg/skills/svelte.svg'
import typescript from '../assets/svg/skills/typescript.svg'
import vue from '../assets/svg/skills/vue.svg'
import bootstrap from '../assets/svg/skills/bootstrap.svg'
import bulma from '../assets/svg/skills/bulma.svg'
import capacitorjs from '../assets/svg/skills/capacitorjs.svg'
import coffeescript from '../assets/svg/skills/coffeescript.svg'
import memsql from '../assets/svg/skills/memsql.svg'
import mongoDB from '../assets/svg/skills/mongoDB.svg'
import mysql from '../assets/svg/skills/mysql.svg'
import postgresql from '../assets/svg/skills/postgresql.svg'
import tailwind from '../assets/svg/skills/tailwind.svg'
import vitejs from '../assets/svg/skills/vitejs.svg'
import vuetifyjs from '../assets/svg/skills/vuetifyjs.svg'
import c from '../assets/svg/skills/c.svg'
import cplusplus from '../assets/svg/skills/cplusplus.svg'
import csharp from '../assets/svg/skills/csharp.svg'
import dart from '../assets/svg/skills/dart.svg'
import go from '../assets/svg/skills/go.svg'
import java from '../assets/svg/skills/java.svg'
import julia from '../assets/svg/skills/julia.svg'
import kotlin from '../assets/svg/skills/kotlin.svg'
import matlab from '../assets/svg/skills/matlab.svg'
import php from '../assets/svg/skills/php.svg'
import python from '../assets/svg/skills/python.svg'
import ruby from '../assets/svg/skills/ruby.svg'
import swift from '../assets/svg/skills/swift.svg'
import adobeaudition from '../assets/svg/skills/adobeaudition.svg'
import aws from '../assets/svg/skills/aws.svg'
import deno from '../assets/svg/skills/deno.svg'
import django from '../assets/svg/skills/django.svg'
import firebase from '../assets/svg/skills/firebase.svg'
import gimp from '../assets/svg/skills/gimp.svg'
import git from '../assets/svg/skills/git.svg'
import graphql from '../assets/svg/skills/graphql.svg'
import lightroom from '../assets/svg/skills/lightroom.svg'
import materialui from '../assets/svg/skills/materialui.svg'
import nginx from '../assets/svg/skills/nginx.svg'
import numpy from '../assets/svg/skills/numpy.svg'
import opencv from '../assets/svg/skills/opencv.svg'
import premierepro from '../assets/svg/skills/premierepro.svg'
import pytorch from '../assets/svg/skills/pytorch.svg'
import selenium from '../assets/svg/skills/selenium.svg'
import strapi from '../assets/svg/skills/strapi.svg'
import tensorflow from '../assets/svg/skills/tensorflow.svg'
import webix from '../assets/svg/skills/webix.svg'
import wordpress from '../assets/svg/skills/wordpress.svg'

import azure from '../assets/svg/skills/azure.svg'
import blender from '../assets/svg/skills/blender.svg'
import fastify from '../assets/svg/skills/fastify.svg'
import figma from '../assets/svg/skills/figma.svg'
import flutter from '../assets/svg/skills/flutter.svg'
import haxe from '../assets/svg/skills/haxe.svg'
import ionic from '../assets/svg/skills/ionic.svg'
import markdown from '../assets/svg/skills/markdown.svg'
import microsoftoffice from '../assets/svg/skills/microsoftoffice.svg'
import picsart from '../assets/svg/skills/picsart.svg'
import sketch from '../assets/svg/skills/sketch.svg'
import unity from '../assets/svg/skills/unity.svg'
import wolframalpha from '../assets/svg/skills/wolframalpha.svg'

import canva from '../assets/svg/skills/canva.svg'



export const skillsImage = (skill) => {
    const skillID = skill.toLowerCase();
    switch (skillID) {
        case 'gcp':
            return gcp;
        case 'html':
            return html;
        case 'photoshop':
            return photoshop;
        case 'docker':
            return docker;
        case 'illustrator':
            return illustrator;
        case 'adobe xd':
            return adobeXd;
        case 'after effects':
            return afterEffects;
        case 'css':
            return css;
        case 'angular':
            return angular;
        case 'javascript':
            return javascript;
        case 'next js':
            return nextJS;
        case 'node js':
            return nodeJS;
        case 'nuxt js':
            return nuxtJS;
        case 'react':
            return react;
        case 'servlet':
            return "data:image/png;base64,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";
        case 'jsp':
            return "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQsDV8VEKwoYFWhuSUMSks0GthzgiY7dG41-TECfm8m&s";
        case 'spring framework':
            return "https://4.bp.blogspot.com/-9kYSwCDRbms/W-qSUvwnFWI/AAAAAAAAEsE/j4EeFEPQHBc-QpxMV9l3gQAaLAuG2WhTgCLcBGAs/s1600/spring-framework.png";
        case 'bootstrap':
            return bootstrap;
        case 'spring boot':
            return "https://image.pngaaa.com/546/2459546-middle.png";
        case 'spring security':
            return "https://i.imgur.com/NH5MHut.png";
        case 'coffeescript':
            return coffeescript;
        case 'memsql':
            return memsql;
        case 'mongodb':
            return mongoDB;
        case 'mysql':
            return mysql;
        case 'postgresql':
            return postgresql;
        case 'tailwind':
            return tailwind;
        case 'vitejs':
            return vitejs;
        case 'vuetifyjs':
            return vuetifyjs;
        case 'c':
            return c;
        case 'c++':
            return cplusplus;
        case 'c#':
            return csharp;
        case 'dart':
            return dart;
        case 'go':
            return go;
        case 'java':
            return java;
        case 'kotlin':
            return kotlin;
        case 'julia':
            return julia;
        case 'matlab':
            return matlab;
        case 'php':
            return php;
        case 'python':
            return python;
        case 'ruby':
            return ruby;
        case 'swift':
            return swift;
        case 'adobe audition':
            return adobeaudition;
        case 'aws':
            return aws;
        case 'deno':
            return deno;
        case 'django':
            return django;
        case 'firebase':
            return firebase;
        case 'gimp':
            return gimp;
        case 'git':
            return git;
        case 'graphql':
            return graphql;
        case 'lightroom':
            return lightroom;
        case 'materialui':
            return materialui;
        case 'nginx':
            return nginx;
        case 'numpy':
            return numpy;
        case 'opencv':
            return opencv;
        case 'premiere pro':
            return premierepro;
        case 'pytorch':
            return pytorch;
        case 'selenium':
            return selenium;
        case 'strapi':
            return strapi;
        case 'tensorflow':
            return tensorflow;
        case 'webix':
            return webix;
        case 'wordpress':
            return wordpress;
        case 'azure':
            return azure;
        case 'blender':
            return blender;
        case 'fastify':
            return fastify;
        case 'figma':
            return figma;
        case 'flutter':
            return flutter;
        case 'haxe':
            return haxe;
        case 'ionic':
            return ionic;
        case 'markdown':
            return markdown;
        case 'microsoft office':
            return microsoftoffice;
        case 'picsart':
            return picsart;
        case 'sketch':
            return sketch;
        case 'unity':
            return unity;
        case 'wolframalpha':
            return wolframalpha;
        case 'canva':
            return canva;
        
        default:
            break;
    }
}
