// @ts-check
import { defineConfig, fontProviders } from "astro/config";

import mdx from '@astrojs/mdx';
import compressor from "astro-compressor";
import playformCompress from '@playform/compress';
import mailObfuscation from "astro-mail-obfuscation";

import { unified } from '@astrojs/markdown-remark';
import rehypeAutolinkHeadings from 'rehype-autolink-headings';
import remarkToc from 'remark-toc';
import rehypeSlug from 'rehype-slug';
import rehypeExternalLinks from "rehype-external-links";

import sitemap from "@astrojs/sitemap";

// https://astro.build/config
export default defineConfig({
    site: 'https://eurovis27.github.io',
    base: 'web', // = import.meta.env.BASE_URL
    trailingSlash: 'always',
    compressHTML: true,
    image: {
        responsiveStyles: true,
    },
    integrations: [
        mdx(), 
        playformCompress({
            // if you use tailwind or postcss, your CSS is already minified
            CSS: false,
            // astro already minifies html, but not inlined javascript, so this does have an impact of about ~12% for me.
            HTML: true,
            // images imported as assets are already optimized as webp.
            // if you have images in your /public directory, you may want to compress them with this package.
            Image: false,
            // javascript is already minified by vite; enabling this option only reduces file size by < 1%, so skip.
            JavaScript: false,
            // markup in any imported SVGs needs to be minified to remove comments etc.
            // inline SVGs are treated as HTML and minified as such.
            SVG: true,
        }), 
        compressor({
            gzip: false,
            brotli: true,
            fileExtensions: [".css", ".js", ".html", ".xml", ".cjs", ".mjs", ".svg", ".txt", ".mdx", ".md", ".astro"]
        }), 
        mailObfuscation(), 
        sitemap()
    ],
    markdown: {
        processor: unified({
            remarkPlugins: [[remarkToc, { heading: 'contents' }]],
            rehypePlugins: [
                rehypeSlug,
                [rehypeAutolinkHeadings, { behavior: 'append' }],
                [rehypeExternalLinks,
                    { // Only works for links in md files!
                        target: "\_blank",
                        rel: ["noopener", "noreferrer", "external"],
                    }]
            ],
        }),
    },
    fonts: [{
        provider: fontProviders.local(),
        name: "Roboto Regular",
        cssVariable: "--font-roboto-regular",
        options: {
            variants: [{
                src: [
                    './src/assets/fonts/roboto/Roboto-Regular.ttf'
                ],
                weight: 400,
                style: 'normal',
                display: 'swap'
            }]
        }
    },
    {
        provider: fontProviders.local(),
        name: "Roboto Medium",
        cssVariable: "--font-roboto-medium",
        options: {
            variants: [{
                src: [
                    './src/assets/fonts/roboto/Roboto-Medium.ttf'
                ],
                weight: 500,
                style: 'normal'
            }]
        }
    },
    {
        provider: fontProviders.local(),
        name: "Roboto Bold",
        cssVariable: "--font-roboto-bold",
        options: {
            variants: [{
                src: [
                    './src/assets/fonts/roboto/Roboto-Bold.ttf'
                ],
                weight: 700,
                style: 'normal'
            }]
        }
    },
    {
        provider: fontProviders.local(),
        name: "Roboto Condensed",
        cssVariable: "--font-roboto-condensed",
        options: {
            variants: [{
                src: [
                    './src/assets/fonts/roboto-condensed/RobotoCondensed-Regular.ttf'
                ],
                weight: 400,
                style: 'normal'
            }]
        }
    },
    {
        provider: fontProviders.local(),
        name: "Roboto Condensed Light",
        cssVariable: "--font-roboto-condensed-light",
        options: {
            variants: [{
                src: [
                    './src/assets/fonts/roboto-condensed/RobotoCondensed-Light.ttf'
                ],
                weight: 300,
                style: 'normal'
            }]
        }
    },
    {
        provider: fontProviders.local(),
        name: "Roboto Condensed Bold",
        cssVariable: "--font-roboto-condensed-bold",
        options: {
            variants: [{
                src: [
                    './src/assets/fonts/roboto-condensed/RobotoCondensed-Bold.ttf'
                ],
                weight: 700,
                style: 'normal'
            }]
        }
    }]
});