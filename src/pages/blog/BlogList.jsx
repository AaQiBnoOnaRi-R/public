import React, { useEffect, useState } from 'react';
import { Container, Row, Col, Card, Badge, Button, Form, InputGroup } from 'react-bootstrap';
import api from '../../utils/Api';
import { Link } from 'react-router-dom';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import './blog.css';

const BlogList = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [rawResponse, setRawResponse] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTag, setSelectedTag] = useState('');

  useEffect(() => {
    let mounted = true;
    const fetch = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await api.get('/blog/blogs/', { params: { page_size: 24 } });
        if (!mounted) return;
        setRawResponse(res);
        const items = res.data?.results || [];
        // if backend returned array directly (non-paginated), support that too
        const list = Array.isArray(res.data) ? res.data : items;
        setBlogs(list.map(b => ({
          id: b.id,
          title: b.title,
          summary: b.summary || b.short_description || '',
          cover_image: b.cover_image || '',
          slug: b.slug,
          meta: b.meta || {},
          published_at: b.published_at || b.created_at || null,
        })));
      } catch (err) {
        setError(err?.response?.data || err.message || 'Failed to load blogs');
      } finally {
        if (mounted) setLoading(false);
      }
    };
    fetch();
    return () => { mounted = false; };
  }, []);

  return (
    <div>
      <Navbar />
      <Container className="page-wrapper" style={{ marginTop: 90, marginBottom: 40 }}>
        <div className="blog-hero hero-animate">
          <div className="container">
            <h1 className="hero-title">Read our latest stories</h1>
            <p className="hero-subtitle mb-0">Expert tips, travel guides, and company updates — curated to help your journey.</p>
          </div>
        </div>

        <h2 className="mb-4 hero-subtitle">Featured & Recent</h2>
      {loading && (
        <Row className="blogs-grid">
          {Array.from({ length: 6 }).map((_, i) => (
            <Col sm={4} md={4} lg={4} className="mb-4" key={i}>
              <Card className="h-100 shadow-sm">
                <div style={{ height: 200, background: '#e9ecef', borderRadius: '0.25rem' }} />
                <Card.Body>
                  <div style={{ height: 18, background: '#e9ecef', borderRadius: 4, width: '70%', marginBottom: 12 }} />
                  <div style={{ height: 12, background: '#f1f1f1', borderRadius: 4, width: '90%', marginBottom: 8 }} />
                  <div style={{ height: 12, background: '#f1f1f1', borderRadius: 4, width: '60%', marginBottom: 8 }} />
                  <div className="d-flex justify-content-between align-items-center mt-3">
                    <div style={{ height: 28, width: 90, background: '#e9ecef', borderRadius: 20 }} />
                    <div style={{ height: 12, width: 60, background: '#f1f1f1', borderRadius: 4 }} />
                  </div>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      )}
      {error && <p className="text-danger">{typeof error === 'string' ? error : JSON.stringify(error)}</p>}
      {/* Filters: search + tag */}
      <Row className="mb-3 g-2 align-items-center">
        <Col xs={12} md={6} lg={6}>
          <InputGroup>
            <Form.Control placeholder="Search blogs by title or excerpt..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
            <Button variant="outline-secondary" onClick={() => setSearchQuery('')}>Clear</Button>
          </InputGroup>
        </Col>
        <Col xs={12} md={4} lg={3}>
          <Form.Select value={selectedTag} onChange={(e) => setSelectedTag(e.target.value)}>
            <option value="">All tags</option>
            {Array.from(new Set(blogs.flatMap(b => (b.meta?.tags || [])))).map(t => (
              <option key={t} value={t}>{t}</option>
            ))}
          </Form.Select>
        </Col>
        <Col xs={12} md={2} lg={3} className="text-end">
          <Button variant="outline-primary" onClick={() => { setSearchQuery(''); setSelectedTag(''); }}>Reset</Button>
        </Col>
      </Row>

      <Row className="blogs-grid">
        {blogs.filter(b => {
          const q = searchQuery.trim().toLowerCase();
          if (q) {
            const inTitle = (b.title || '').toLowerCase().includes(q);
            const inSummary = (b.summary || '').toLowerCase().includes(q);
            if (!(inTitle || inSummary)) return false;
          }
          if (selectedTag) {
            const tags = b.meta?.tags || [];
            if (!tags.includes(selectedTag)) return false;
          }
          return true;
        }).map((blog, idx) => (
          <Col sm={4} md={4} lg={4} className="mb-4" key={blog.id}>
            <Link to={`/blogs/${blog.slug || blog.id}`} className="text-decoration-none text-reset">
              <Card className={`blog-card-custom card-animate delay-${(idx % 6) + 1}`} style={{ cursor: 'pointer' }}>
                <div className="blog-card-top">
                  {blog.cover_image ? (
                    <img className="blog-card-img" src={blog.cover_image} alt={blog.title} />
                  ) : (
                    <div className="blog-card-img" style={{ background: '#f2f2f2' }} />
                  )}
                  <div className="tag-badges">
                    {blog.meta?.tags && blog.meta.tags.slice(0,2).map((t, i) => (
                      <Badge key={i} bg="info" className="small">{t}</Badge>
                    ))}
                  </div>
                </div>
                <div className="blog-card-body">
                  <div className="blog-card-title">{blog.title}</div>
                  <div className="blog-card-excerpt">{blog.summary && blog.summary.substring(0, 160)}{blog.summary && blog.summary.length > 160 ? '...' : ''}</div>
                  <div className="blog-meta">
                    <small className="text-muted">{blog.published_at ? new Date(blog.published_at).toLocaleDateString() : ''}</small>
                    <span className="read-badge">Read more</span>
                  </div>
                </div>
              </Card>
            </Link>
          </Col>
        ))}
      </Row>
      {blogs.length === 0 && !loading && (
        <div>
          <p className="text-muted">No blogs found.</p>
          {rawResponse && (
            <div className="mt-3">
              <small className="text-muted">Debug: API returned status {rawResponse.status}.</small>
              <div><small className="text-muted">Request URL: {rawResponse.config && rawResponse.config.url}{rawResponse.request && rawResponse.request.responseURL ? ` → ${rawResponse.request.responseURL}` : ''}</small></div>
              <pre style={{ maxHeight: 200, overflow: 'auto', background: '#f8f9fa', padding: 8 }}>{JSON.stringify(rawResponse.data, null, 2)}</pre>
            </div>
          )}
          {!rawResponse && (
            <div className="mt-2"><small className="text-muted">If you expected blogs, ensure the backend is running and VITE_API_BASE is set to your local API in the public frontend (.env). Also check Network tab for GET /api/blog/blogs/.</small></div>
          )}
        </div>
      )}
      </Container>
      <Footer />
    </div>
  );
};

export default BlogList;
