import React from 'react';
import { HelmetProvider, Helmet } from 'react-helmet-async';
import { TooltipProvider } from '../ui/tooltip';

const PageMeta = ({
  title,
  description,
}: {
  title: string;
  description: string;
}) => (
  <Helmet>
    <title>{title}</title>
    <meta name="description" content={description} />
    <meta property="og:title" content={title} />
    <meta property="og:description" content={description} />
  </Helmet>
);

export const AppWrapper = ({ children }: { children: React.ReactNode }) => (
  <HelmetProvider>
    <TooltipProvider>{children}</TooltipProvider>
  </HelmetProvider>
);

export default PageMeta;
