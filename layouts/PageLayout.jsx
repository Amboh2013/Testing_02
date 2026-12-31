import React from 'react';

/**
 * PageLayout component
 * 
 * A basic reusable page layout component that provides a header, main content area, and footer.
 *
 * Usage:
 * Wrap the content of your page inside <PageLayout> to apply the layout.
 *
 * Example:
 * <PageLayout>
 *   <h1>Page Title</h1>
 *   <p>This is the page content.</p>
 * </PageLayout>
 *
 * Props:
 * - children: React nodes to be rendered inside the main content section.
 */

const PageLayout = ({ children }) => {
  return (
    <div className="page-layout" style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <header style={{ background: '#eee', padding: '1rem', textAlign: 'center' }}>
        <h1>Header</h1>
      </header>

      <main style={{ flex: '1', padding: '1rem' }}>
        {children}
      </main>

      <footer style={{ background: '#eee', padding: '1rem', textAlign: 'center' }}>
        <small>Footer</small>
      </footer>
    </div>
  );
};

export default PageLayout;
