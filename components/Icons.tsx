
import React from 'react';

export const GitHubIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="currentColor" {...props}>
    <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"></path>
  </svg>
);

export const LinkedInIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M20.5 2h-17A1.5 1.5 0 002 3.5v17A1.5 1.5 0 003.5 22h17a1.5 1.5 0 001.5-1.5v-17A1.5 1.5 0 0020.5 2zM8 19H5v-9h3zM6.5 8.25A1.75 1.75 0 118.25 6.5 1.75 1.75 0 016.5 8.25zM19 19h-3v-4.74c0-1.42-.6-1.93-1.38-1.93-.91 0-1.38.61-1.38 1.93V19h-3v-9h2.9v1.3a3.11 3.11 0 012.7-1.4c1.55 0 3.28.98 3.28 3.68z"></path>
  </svg>
);

export const TwitterIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" {...props}>
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
);

export const CircuitIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg width="200" height="100" viewBox="0 0 200 100" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
    <defs>
      <linearGradient id="cyan-grad" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" style={{stopColor: '#00e5ff', stopOpacity: 1}} />
        <stop offset="100%" style={{stopColor: '#00e5ff', stopOpacity: 0}} />
      </linearGradient>
      <linearGradient id="magenta-grad" x1="100%" y1="0%" x2="0%" y2="0%">
        <stop offset="0%" style={{stopColor: '#f000ff', stopOpacity: 1}} />
        <stop offset="100%" style={{stopColor: '#f000ff', stopOpacity: 0}} />
      </linearGradient>
    </defs>
    <path d="M200 40 H120 C110 40 110 50 100 50 C90 50 90 60 80 60 H0" stroke="url(#magenta-grad)" strokeWidth="2" />
    <circle cx="80" cy="60" r="3" fill="#f000ff" />
    <circle cx="100" cy="50" r="3" fill="#f000ff" />
    <circle cx="120" cy="40" r="3" fill="#f000ff" />
    <path d="M200 60 H140 C130 60 130 50 120 50 C110 50 110 40 100 40 H0" stroke="url(#cyan-grad)" strokeWidth="2" />
    <circle cx="100" cy="40" r="3" fill="#00e5ff" />
    <circle cx="120" cy="50" r="3" fill="#00e5ff" />
    <circle cx="140" cy="60" r="3" fill="#00e5ff" />
    <path d="M0 30 H80 C90 30 90 20 100 20 C110 20 110 10 120 10 H200" stroke="url(#cyan-grad)" strokeWidth="2" />
    <circle cx="80" cy="30" r="3" fill="#00e5ff" />
    <circle cx="100" cy="20" r="3" fill="#00e5ff" />
    <circle cx="120" cy="10" r="3" fill="#00e5ff" />
    <path d="M0 70 H60 C70 70 70 80 80 80 C90 80 90 90 100 90 H200" stroke="url(#magenta-grad)" strokeWidth="2" />
    <circle cx="60" cy="70" r="3" fill="#f000ff" />
    <circle cx="80" cy="80" r="3" fill="#f000ff" />
    <circle cx="100" cy="90" r="3" fill="#f000ff" />
    <path d="M0 55 H90 C95 55 95 65 100 65 C105 65 105 75 110 75 H200" stroke="url(#cyan-grad)" strokeWidth="2" />
    <circle cx="90" cy="55" r="3" fill="#00e5ff" />
    <circle cx="100" cy="65" r="3" fill="#00e5ff" />
    <circle cx="110" cy="75" r="3" fill="#00e5ff" />
  </svg>
);


export const CloudIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15a4.5 4.5 0 0 0 4.5 4.5H18a3.75 3.75 0 0 0 1.332-7.257 3 3 0 0 0-5.223-1.684 4.5 4.5 0 0 0-8.223-1.684A4.5 4.5 0 0 0 2.25 15Z" />
    </svg>
);

export const AutomationIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 6h9.75M10.5 6a1.5 1.5 0 1 1-3 0m3 0a1.5 1.5 0 1 0-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m-9.75 0h9.75" />
    </svg>
);

export const CICDIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.59 14.37a6 6 0 0 1-5.84 7.38v-4.8m5.84-2.58a14.98 14.98 0 0 0 6.16-12.12A14.98 14.98 0 0 0 9.63 2.25a14.98 14.98 0 0 0-10.63 10.63A14.98 14.98 0 0 0 5.16 21.75" />
    </svg>
);


export const AWSIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 60" fill="none" {...props}><path fill="#FF9900" d="M11.75 44.59c-.2-.5-1.1-1.3-1.1-1.3s-1-1.1-1.2-1.7c-1-2.9 1.1-4.2 1.1-4.2s3.1-2.3 6.8 0c3.8 2.3 4.2 6 4.2 6s.7 4.1-3.6 5.8c-4.3 1.7-6.2-4.6-6.2-4.6z"/><path fill="#232F3E" d="M22.55 42.19c0 1.9-2.7 3-2.7 3s-3.7 1.8-6.1-1.4c-2.4-3.2-1.3-6 .2-6.7 1.4-.7 3.3-.2 3.3-.2s4 1.4 5.3 5.3z"/><path fill="#FF9900" d="M26.75 32.79c-.2-.6-1-1.5-1-1.5s-1-1.3-1.2-1.9c-1-3.4 1-4.8 1-4.8s3.1-2.6 6.8 0c3.8 2.6 4.1 6.8 4.1 6.8s.7 4.7-3.6 6.6c-4.3 1.9-6.1-5.2-6.1-5.2z"/><path fill="#232F3E" d="M37.55 30.09c0 2.2-2.7 3.4-2.7 3.4s-3.7 2-6.1-1.6c-2.4-3.6-1.3-6.8.2-7.5 1.4-.8 3.3-.2 3.3-.2s4 1.6 5.3 5.9z"/><path fill="#FF9900" d="M41.05 22.89c-.2-.6-1-1.5-1-1.5s-1-1.3-1.2-1.9c-1-3.4 1-4.8 1-4.8s3.1-2.6 6.8 0c3.8 2.6 4.1 6.8 4.1 6.8s.7 4.7-3.6 6.6c-4.3 1.9-6.1-5.2-6.1-5.2z"/><path fill="#232F3E" d="M51.85 20.19c0 2.2-2.7 3.4-2.7 3.4s-3.7 2-6.1-1.6c-2.4-3.6-1.3-6.8.2-7.5 1.4-.8 3.3-.2 3.3-.2s4 1.6 5.3 5.9z"/><path fill="#232F3E" d="M62.05 45.49H90.45v2.3H62.05v-2.3zm-1.5-2.29H92.25v2.3H60.55v-2.3zm-.1-2.2c16.3 0 29.8 1.1 33 2.1v2.3c-3.1-1.1-16.7-2.1-33-2.1v-2.3z"/><path fill="#FF9900" d="M76.95 24.39c-9.2 0-14.5 5.5-14.5 13.5v1.2h3.3v-1.1c0-6.1 4-10.7 11.2-10.7s11.2 4.6 11.2 10.7v1.1h3.3v-1.2c0-8-5.3-13.5-14.5-13.5z"/><path fill="#232F3E" d="M72.05 41.29v-5.6c0-1.8.4-2.6 2-2.6 1.7 0 2 1.1 2 2.7v5.5h3.2v-6.2c0-3.1-1.8-4.6-4.6-4.6-2.9 0-4.6 1.6-4.6 4.7v6.1h2z"/></svg>
);

export const AzureIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M13.102 4.112l-8.43 8.43L.655 8.524a.89.89 0 01-.01-1.26l3.3-3.3a.89.89 0 011.26 0l2.39 2.39L11.842 2.85a.89.89 0 011.26.01l.001 1.251zm-1.84 1.84L5.61 11.604l5.968 5.968 7.301-7.301-4.704-4.704zM23.345 15.476l-4.017 4.018a.89.89 0 01-1.26 0l-5.65-5.65 5.65-5.65 4.017 4.017a.89.89 0 010 1.26z" fill="#008AD7"/>
  </svg>
);

export const GCPIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" {...props}>
    <path d="M11.957 16.5c-2.485 0-4.5-2.015-4.5-4.5s2.015-4.5 4.5-4.5c1.373 0 2.583.613 3.404 1.565l-1.488 1.488c-.378-.378-.89-.603-1.466-.603-1.092 0-1.979.887-1.979 1.979s.887 1.979 1.979 1.979c1.432 0 1.77-.921 1.83-1.408h-1.83v-1.905h3.76c.045.242.067.494.067.766 0 2.268-1.523 3.84-3.76 3.84z" fill="#4285F4"/>
    <path d="M11.95 24c-6.627 0-12-5.373-12-12s5.373-12 12-12c3.483 0 6.556 1.488 8.783 3.876L18.42 8.19c-1.46-1.378-3.414-2.222-5.92-2.222-4.908 0-8.887 3.98-8.887 8.888s3.979 8.888 8.888 8.888c2.986 0 5.143-1.258 6.78-2.85l2.253 2.253C18.506 22.512 15.433 24 11.95 24z" fill="#4285F4"/>
  </svg>
);

export const DockerIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" {...props}>
    <path d="M22.42 12.87c.22-1.02.38-2.08.38-3.15C22.8 4.03 18.77 0 14.08 0H5.5C4.12 0 3 1.12 3 2.5v12.25c0 .9.51 1.72 1.3 2.15l-1.92 3.85a.75.75 0 00.67 1.08h1.8c.22 0 .43-.1.57-.27l2-2.5h8.33c4.27 0 7.85-3.15 8.15-7.21zM5.5 13.25v-10h7.58c3.27 0 5.92 2.65 5.92 5.92 0 .54-.07 1.07-.21 1.58H5.75c-.14 0-.25-.11-.25-.25v-1.33c0-.14.11-.25.25-.25h6a.75.75 0 000-1.5H5.75a.25.25 0 01-.25-.25V5.5c0-.14.11-.25.25-.25h5.5a.75.75 0 000-1.5H5.5z" fill="#2496ED" />
  </svg>
);

export const KubernetesIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" {...props}>
    <path d="M12 2c-5.523 0-10 4.477-10 10s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm3.393 12.18l-3.328 1.77-3.328-1.77.01-6.195 3.32-1.767 3.32 1.767v6.195zM12 12.753l2.093-1.112-2.093-1.113-2.093 1.113L12 12.753zm4.512 2.062l1.623.864-1.623.863V18.8l-1.623-.863v-1.73l1.623-.863v-1.542zm-5.13 2.19l-3.328 1.77v-3.34l3.328-1.77v3.34zM7.488 14.812l-1.623-.864 1.623-.863v1.727zm-1.623-3.275l1.623-.863V8.95l-1.623.863v1.724zM12 3.668l3.328 1.77-3.328 1.77L8.672 5.438 12 3.668z" fill="#326CE5" />
  </svg>
);

export const TerraformIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" {...props}>
    <path d="M2.5 13.938V4.766L12 0l9.5 4.766v9.172L12 18.703l-9.5-4.765zM12 1.54l-8 4.02v7.26l8 4.02 8-4.02V5.56l-8-4.02zM3.5 5.56v7.26l4.5 2.26V7.82L3.5 5.56zM9 16.03l4-2.01v-9l-4 2.01v9.01zm5-10.21v9.01l4.5-2.26V7.82L14 5.82z" fill="#623CE7" />
  </svg>
);

export const AnsibleIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" {...props}>
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1.09-2.61L12 16.29l1.09 1.1 3.54-3.54-1.09-1.09-2.45 2.45-2.45-2.45L9.57 15l2.34 2.39zM12 11.29l1.09 1.1 3.54-3.54-1.09-1.09-2.45 2.45-2.45-2.45-1.09 1.09L12 11.29z" fill="#EE0000" />
  </svg>
);

export const JenkinsIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" {...props}>
    <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm0 21.6c-5.302 0-9.6-4.298-9.6-9.6S6.698 2.4 12 2.4s9.6 4.298 9.6 9.6-4.298 9.6-9.6 9.6z" fill="#D24939"/>
    <path d="M12 6c-3.313 0-6 2.687-6 6s2.687 6 6 6 6-2.687 6-6-2.687-6-6-6zm0 10.8c-2.651 0-4.8-2.149-4.8-4.8s2.149-4.8 4.8-4.8 4.8 2.149 4.8 4.8-2.149 4.8-4.8 4.8z" fill="#D24939"/>
    <path d="M13.2 11.4h-2.4v1.2h2.4c.663 0 1.2.537 1.2 1.2s-.537 1.2-1.2 1.2h-3.6V9h3.6c.663 0 1.2.537 1.2 1.2s-.537 1.2-1.2 1.2z" fill="#D24939"/>
  </svg>
);

export const GithubActionsIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" {...props}>
    <path d="M12 2C6.475 2 2 6.475 2 12c0 5.525 4.475 10 10 10 5.525 0 10-4.475 10-10C22 6.475 17.525 2 12 2zM9.6 17.2l-3.8-3.8L7.2 12l2.4 2.4 5.6-5.6L16.6 10l-7 7.2z" fill="#2088FF"/>
  </svg>
);

export const PrometheusIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" {...props}>
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-3-11h6v2h-6zm0 3h6v2h-6zm0 3h4v2h-4z" fill="#E6522C"/>
  </svg>
);

export const GrafanaIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" {...props}>
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-4-10h8v2h-8zm0 3h8v2h-8zm0 3h6v2h-6z" fill="#F46800"/>
  </svg>
);

export const ELKIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" {...props}>
    <path d="M12.923 2.25L5.077 8.3v7.4l7.846 6.05 7.846-6.05V8.3L12.923 2.25zM12 4.41l5.77 4.45-2.885 2.22-5.77-4.45L12 4.41zm-6.923 5.34l2.885-2.22 5.77 4.45-2.885 2.22-5.77-4.45zm1.154 8.08V11.2l5.77 4.45v6.63l-5.77-4.45zm7.538 0l-5.77 4.45V15.65l5.77-4.45v6.63z" fill="#005571"/>
  </svg>
);