// mindmap.js — D3 v7 radial mindmap

(function () {
  // ── Config ────────────────────────────────────────────────
  const NODE_H  = 26;       // node pill height
  const NODE_PX = 14;       // horizontal padding inside pill

  // ── Helpers ───────────────────────────────────────────────

  /** Count leaf nodes in a subtree (used for angular weighting). */
  function countLeaves(node) {
    if (!node.children || node.children.length === 0) return 1;
    return node.children.reduce((s, c) => s + countLeaves(c), 0);
  }

  /** Walk up the hierarchy to find the color set on the top-level category. */
  function branchColor(node) {
    if (!node.parent) return '#ffffff';
    if (!node.parent.parent) return node.data.color || '#ffffff';
    return branchColor(node.parent);
  }

  /** Convert polar (angle, radius) to Cartesian (x, y). */
  function radialPoint(angle, radius) {
    return [
      radius * Math.cos(angle - Math.PI / 2),
      radius * Math.sin(angle - Math.PI / 2)
    ];
  }

  // ── Dimensions ────────────────────────────────────────────
  const W = window.innerWidth;
  const H = window.innerHeight;
  const radius = Math.min(W, H) * 0.38;

  // ── SVG setup ─────────────────────────────────────────────
  const svg = d3.select('#mindmap')
    .append('svg')
    .attr('width', W)
    .attr('height', H);

  const zoomGroup = svg.append('g');

  const g = zoomGroup.append('g');

  // ── Zoom ──────────────────────────────────────────────────
  const zoom = d3.zoom()
    .scaleExtent([0.2, 4])
    .on('zoom', event => {
      zoomGroup.attr('transform', event.transform);
    });

  svg.call(zoom);

  // Default transform: center the graph
  const defaultTransform = d3.zoomIdentity.translate(W / 2, H / 2);
  svg.call(zoom.transform, defaultTransform);

  // Reset button
  d3.select('#reset-btn').on('click', () => {
    svg.transition().duration(400)
      .call(zoom.transform, defaultTransform);
  });

  // ── Tree layout ───────────────────────────────────────────
  const tree = d3.tree()
    .size([2 * Math.PI, radius])
    .separation((a, b) => {
      const wa = countLeaves(a);
      const wb = countLeaves(b);
      return (wa + wb) / 2 / (a.depth || 1);
    });

  // ── Build hierarchy ───────────────────────────────────────
  function buildHierarchy(data) {
    const root = d3.hierarchy(data);
    root.descendants().forEach(d => {
      d._id = d.data.id;
      // Show only root + 8 top-level categories on load; collapse everything else
      if (d.depth >= 1 && d.children) {
        d._children = d.children;
        d.children = null;
      }
    });
    return root;
  }

  const root = buildHierarchy(window.mindmapData);

  // ── Render groups (links behind nodes) ────────────────────
  const linkGroup = g.append('g').attr('class', 'links');
  const nodeGroup = g.append('g').attr('class', 'nodes');

  // Scratch text element for measuring label widths
  const measureText = svg.append('text')
    .style('font-size', '12px')
    .style('font-family', "'IBM Plex Sans', sans-serif")
    .style('visibility', 'hidden');

  const DURATION = 350; // ms for all transitions

  // ── Main render function ───────────────────────────────────
  function render() {
    tree(root);

    const descendants = root.descendants();
    const links       = root.links();
    const t           = svg.transition().duration(DURATION);

    // ── Links ─────────────────────────────────────────────
    const linkRadial = d3.linkRadial().angle(d => d.x).radius(d => d.y);

    const linkSel = linkGroup.selectAll('.link')
      .data(links, d => d.target._id);

    linkSel.enter()
      .append('path')
      .attr('class', 'link')
      .attr('stroke', d => branchColor(d.target))
      .attr('stroke-opacity', 0)
      .attr('d', linkRadial)
      .merge(linkSel)
      .transition(t)
        .attr('stroke', d => branchColor(d.target))
        .attr('stroke-opacity', 0.5)
        .attr('d', linkRadial);

    linkSel.exit()
      .transition(t)
        .attr('stroke-opacity', 0)
        .remove();

    // ── Nodes ─────────────────────────────────────────────
    const nodeSel = nodeGroup.selectAll('.node')
      .data(descendants, d => d._id);

    const nodeEnter = nodeSel.enter()
      .append('g')
      .attr('opacity', 0)
      .attr('transform', d => {
        // Enter from parent position
        const src = d.parent || d;
        const [x, y] = radialPoint(src.x, src.y);
        return `translate(${x},${y})`;
      });

    nodeEnter.append('rect');
    nodeEnter.append('text');

    const nodeUpdate = nodeEnter.merge(nodeSel);

    // Style each node (immediate — no transition on pill size/color)
    nodeUpdate.each(function (d) {
      const el     = d3.select(this);
      const isRoot = !d.parent;
      const label  = d.data.label;
      const color  = isRoot ? '#4d7fa8' : branchColor(d);

      measureText.text(label);
      const tw = measureText.node().getComputedTextLength() || label.length * 7;
      const pw = tw + NODE_PX * 2;
      const ph = isRoot ? 40 : NODE_H;

      el.select('rect')
        .attr('x', -pw / 2)
        .attr('y', -ph / 2)
        .attr('width', pw)
        .attr('height', ph)
        .attr('rx', ph / 2)
        .attr('ry', ph / 2)
        .attr('stroke', color)
        .style('fill', isRoot ? 'var(--root-bg)' : color);

      el.select('text')
        .text(label)
        .attr('text-anchor', 'middle')
        .style('font-size', isRoot ? '14px' : '12px')
        .style('font-weight', isRoot ? '600' : '400');
    });

    // Rebuild class list
    nodeUpdate.attr('class', d => {
      const cls = ['node'];
      if (!d.parent) cls.push('root');
      if (d._children && !d.children) cls.push('collapsed');
      if (d.data.description || (d.data.links && d.data.links.length))
        cls.push('has-content');
      return cls.join(' ');
    });

    // Animate position
    nodeUpdate.transition(t)
      .attr('opacity', 1)
      .attr('transform', d => {
        const [x, y] = radialPoint(d.x, d.y);
        return `translate(${x},${y})`;
      });

    nodeSel.exit()
      .transition(t)
        .attr('opacity', 0)
        .remove();
  }

  // ── Expand / collapse on single click ─────────────────────
  function toggle(d) {
    if (d.children) {
      d._children = d.children;
      d.children  = null;
    } else if (d._children) {
      d.children  = d._children;
      d._children = null;
    }
  }

  // Datum lives on individual .node elements, not on nodeGroup itself.
  // Use event.target.closest() + d3.select().datum() for all interactions.

  function nodeFromEvent(event) {
    const el = event.target.closest('g.node');
    return el ? d3.select(el).datum() : null;
  }

  nodeGroup.on('click', function (event) {
    const d = nodeFromEvent(event);
    if (!d || !d.parent) return;
    event.stopPropagation();
    toggle(d);
    render();
  });

  // ── Hover: highlight edge path to root ────────────────────
  nodeGroup.on('mouseover', function (event) {
    const d = nodeFromEvent(event);
    if (!d || !d.parent) return;
    const ancestorIds = new Set(d.ancestors().map(a => a._id));
    linkGroup.selectAll('.link')
      .classed('highlighted', l => ancestorIds.has(l.target._id));
  });

  nodeGroup.on('mouseout', function () {
    linkGroup.selectAll('.link').classed('highlighted', false);
  });

  // ── Popup on double-click ─────────────────────────────────
  const popup      = document.getElementById('popup');
  const popupTitle = popup.querySelector('.popup-title');
  const popupDesc  = popup.querySelector('.popup-description');
  const popupLinks = popup.querySelector('.popup-links');
  const popupClose = popup.querySelector('.popup-close');

  function openPopup(d) {
    const { label, description, links } = d.data;
    if (!description && (!links || !links.length)) return;

    popupTitle.textContent = label;
    popupDesc.textContent  = description || '';

    popupLinks.innerHTML = '';
    (links || []).forEach(({ text, url }) => {
      const li = document.createElement('li');
      const a  = document.createElement('a');
      a.href   = url;
      a.textContent = text;
      a.target = '_blank';
      a.rel    = 'noopener noreferrer';
      li.appendChild(a);
      popupLinks.appendChild(li);
    });

    popup.classList.remove('hidden');
  }

  function closePopup() {
    popup.classList.add('hidden');
  }

  nodeGroup.on('dblclick', function (event) {
    event.stopPropagation();
    const d = nodeFromEvent(event);
    if (d) openPopup(d);
  });

  popupClose.addEventListener('click', closePopup);

  popup.addEventListener('click', function (event) {
    if (event.target === popup) closePopup();
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') closePopup();
  });

  // Prevent SVG's built-in double-click zoom from interfering
  svg.on('dblclick.zoom', null);

  // ── Initial render ────────────────────────────────────────
  render();

})();
