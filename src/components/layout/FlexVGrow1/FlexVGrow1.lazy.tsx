import React, { lazy, Suspense } from 'react';

const LazyFlexVGrow1 = lazy(() => import('./FlexVGrow1'));

const FlexVGrow1 = props => (
  <Suspense fallback={null}>
    <LazyFlexVGrow1 {...props} />
  </Suspense>
);

export default FlexVGrow1;
