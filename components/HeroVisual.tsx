'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const codeSnippets = [
  `// Fetch optimization for Next.js App Router
export async function getPerformanceData(id) {
  const metrics = await db.query(\`
    SELECT fcp, lcp, cls, fid
    FROM core_web_vitals
    WHERE project_id = ?
  \`, [id]);
  
  // Revalidate query tags on Edge CDN
  revalidateTag(\`metrics_\${id}\`);
  
  return {
    vitals: metrics,
    timestamp: Date.now(),
    cached: true
  };
}`,
  `// WebGL Fragment Shader compilation
const FragmentShader = \`
  uniform float u_time;
  uniform vec2 u_resolution;
  varying vec2 v_uv;

  void main() {
    vec2 st = gl_FragCoord.xy / u_resolution.xy;
    float glow = sin(st.x * 10.0 + u_time) * 0.5 + 0.5;
    vec3 color = vec3(0.06, 0.72, 0.5) * glow;
    gl_FragColor = vec4(color, 1.0);
  }
\`;`,
  `// Stream architecture configuration
const pipeDataStream = (readStream, writeStream) => {
  readStream
    .pipe(createCipheriv('aes-256-gcm', key, iv))
    .pipe(createGzip())
    .pipe(writeStream)
    .on('finish', () => {
      console.log('Pipeline successfully encrypted and zipped.');
      trackMetrics('pipeline_bytes_processed', readStream.bytesRead);
    });
};`
];

export default function HeroVisual() {
  const [displayText, setDisplayText] = useState('');
  const [snippetIndex, setSnippetIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentText = codeSnippets[snippetIndex];
    let timer: NodeJS.Timeout;

    if (!isDeleting) {
      if (charIndex < currentText.length) {
        timer = setTimeout(() => {
          setDisplayText(currentText.slice(0, charIndex + 1));
          setCharIndex(prev => prev + 1);
        }, 25);
      } else {
        timer = setTimeout(() => {
          setIsDeleting(true);
        }, 3000);
      }
    } else {
      if (charIndex > 0) {
        timer = setTimeout(() => {
          setDisplayText(currentText.slice(0, charIndex - 1));
          setCharIndex(prev => prev - 1);
        }, 10);
      } else {
        setIsDeleting(false);
        setSnippetIndex(prev => (prev + 1) % codeSnippets.length);
      }
    }

    return () => clearTimeout(timer);
  }, [charIndex, isDeleting, snippetIndex]);

  // Syntax highlighting helper
  const renderHighlighted = (text: string) => {
    const lines = text.split('\n');
    return lines.map((line, idx) => {
      // Highlight simple patterns
      const lineHtml = line
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/\b(const|let|var|export|async|await|function|return|import|from|class|extends|void)\b/g, '<span class="keyword">$1</span>')
        .replace(/(["'`])(.*?)\1/g, '<span class="string">$1$2$1</span>')
        .replace(/\b(console|db|revalidateTag|Date|revalidateTag|createCipheriv|createGzip|trackMetrics)\b/g, '<span class="function">$1</span>')
        .replace(/\b(metrics|FragmentShader|pipeDataStream|readStream|writeStream)\b/g, '<span class="variable">$1</span>')
        .replace(/(\/\/.*)/g, '<span class="comment">$1</span>');

      return (
        <div key={idx} className="code-line">
          <span className="code-number">{idx + 1}</span>
          <span className="code-content" dangerouslySetInnerHTML={{ __html: lineHtml }}></span>
        </div>
      );
    });
  };

  return (
    <div className="hero-visual">
      <div className="visual-glow-glow" aria-hidden="true"></div>

      {/* Floating Card 1 */}
      <motion.div 
        animate={{ y: [0, -12, 0] }}
        transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
        className="floating-ui-card card-1"
      >
        <div className="card-header-flex">
          <div className="card-icon-container">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
          </div>
          <span className="card-title-sm">Server Latency</span>
        </div>
        <span className="card-stat-big">14ms</span>
        <div className="card-graph">
          <div className="graph-bar"></div>
          <div className="graph-bar"></div>
          <div className="graph-bar"></div>
          <div className="graph-bar"></div>
          <div className="graph-bar"></div>
          <div className="graph-bar"></div>
        </div>
      </motion.div>

      {/* Floating Card 2 */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
        className="floating-ui-card card-2"
      >
        <div className="card-header-flex">
          <div className="card-icon-container emerald">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
          </div>
          <span className="card-title-sm">Core Web Vitals</span>
        </div>
        <span className="card-stat-big">99.8% Pass</span>
      </motion.div>

      {/* Terminal Visualizer */}
      <div className="code-visualization">
        <div className="code-scanline" aria-hidden="true"></div>
        <div className="code-header">
          <div className="code-dots">
            <div className="code-dot red"></div>
            <div className="code-dot yellow"></div>
            <div className="code-dot green"></div>
          </div>
          <div className="code-tab">PerformanceOptimizer.ts</div>
        </div>
        <div className="code-body">
          {renderHighlighted(displayText)}
          <span className="cursor-blink"></span>
        </div>
      </div>
    </div>
  );
}
