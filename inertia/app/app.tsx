/// <reference path="../../adonisrc.ts" />
/// <reference path="../../config/inertia.ts" />

// import '../css/app.css';
import { hydrateRoot } from 'react-dom/client'
import { createInertiaApp } from '@inertiajs/react';
import { resolvePageComponent } from '@adonisjs/inertia/helpers'
import RootLayout from '~/ui/app/layout';

const appName = import.meta.env.VITE_APP_NAME || 'ExployeeVerify'

createInertiaApp({
  progress: { color: '#5468FF' },

  title: (title) => `${title} - ${appName}`,

  resolve: (name) => {
    return resolvePageComponent(
      `../pages/${name}.tsx`,
      import.meta.glob('../pages/**/*.tsx'),
    )
  },

  setup({ el, App, props }) {

    hydrateRoot(el, <RootLayout> <App {...props} /></RootLayout>)

  },
});