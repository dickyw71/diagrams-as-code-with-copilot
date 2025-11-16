// Simplified D3.js map with embedded SVG elements representing major metabolic regions
// Usage: include this script in an HTML file that loads d3 (v6+)

(function(){
  // Create SVG
  const width = 1200, height = 700;
  const svg = d3.create("svg")
    .attr("width", width)
    .attr("height", height)
    .attr("xmlns", "http://www.w3.org/2000/svg");

  // Regions (rectangles)
  const regions = [
    {id: 'gly', x: 20, y: 20, w: 420, h: 300, color: '#fde0c3', label: 'Glycolysis & Gluconeogenesis'},
    {id: 'tca', x: 460, y: 20, w: 360, h: 360, color: '#f8d7da', label: 'TCA Cycle'},
    {id: 'ppp', x: 20, y: 340, w: 260, h: 180, color: '#e6f5d0', label: 'Pentose Phosphate Pathway'},
    {id: 'lip', x: 300, y: 340, w: 260, h: 160, color: '#fff3b0', label: 'Lipid synthesis'},
    {id: 'aa', x: 700, y: 400, w: 300, h: 160, color: '#e7eef8', label: 'Amino acids'},
    {id: 'nuc', x: 1020, y: 20, w: 160, h: 260, color: '#f3e5f5', label: 'Nucleotides'}
  ];

  svg.selectAll('rect.region')
    .data(regions)
    .enter().append('rect')
    .attr('class','region')
    .attr('x', d=>d.x)
    .attr('y', d=>d.y)
    .attr('width', d=>d.w)
    .attr('height', d=>d.h)
    .attr('fill', d=>d.color)
    .attr('stroke', '#888')
    .attr('rx', 8).attr('ry', 8);

  svg.selectAll('text.rlabel')
    .data(regions)
    .enter().append('text')
    .attr('class','rlabel')
    .attr('x', d=>d.x + 8)
    .attr('y', d=>d.y + 18)
    .text(d=>d.label)
    .attr('font-size', '12px')
    .attr('font-family', 'sans-serif');

  // Nodes (major metabolites)
  const nodes = [
    {id: 'Glc', x: 80, y: 80, label: 'Glucose'},
    {id: 'G6P', x: 200, y: 120, label: 'G6P'},
    {id: 'F6P', x: 300, y: 160, label: 'F6P'},
    {id: 'GAP', x: 360, y: 220, label: 'GAP'},
    {id: 'PYR', x: 420, y: 280, label: 'Pyruvate'},
    {id: 'AcCoA', x: 520, y: 300, label: 'Acetyl-CoA'},
    {id: 'CIT', x: 600, y: 260, label: 'Citrate'},
    {id: 'AKG', x: 660, y: 320, label: 'a-KG'},
    {id: 'OAA', x: 700, y: 220, label: 'OAA'},
    {id: 'R5P', x: 120, y: 420, label: 'R5P'},
    {id: 'PRPP', x: 220, y: 460, label: 'PRPP'},
    {id: 'Malonyl', x: 380, y: 420, label: 'Malonyl-CoA'},
    {id: 'FA', x: 420, y: 480, label: 'Fatty acids'}
  ];

  svg.selectAll('g.node')
    .data(nodes)
    .enter().append('g')
    .attr('class','node')
    .attr('transform', d=>`translate(${d.x},${d.y})`)
    .call(g=>{
      g.append('circle').attr('r',10).attr('fill','#fff').attr('stroke','#333');
      g.append('text').attr('x',14).attr('y',4).text(d=>d.label).attr('font-size','11px').attr('font-family','sans-serif');
    });

  // Links
  const links = [
    {source: 'Glc', target: 'G6P'},
    {source: 'G6P', target: 'F6P'},
    {source: 'F6P', target: 'GAP'},
    {source: 'GAP', target: 'PYR'},
    {source: 'PYR', target: 'AcCoA'},
    {source: 'AcCoA', target: 'CIT'},
    {source: 'CIT', target: 'AKG'},
    {source: 'AKG', target: 'OAA'},
    {source: 'G6P', target: 'R5P'},
    {source: 'R5P', target: 'PRPP'},
    {source: 'AcCoA', target: 'Malonyl'},
    {source: 'Malonyl', target: 'FA'}
  ];

  svg.selectAll('path.link')
    .data(links)
    .enter().append('path')
    .attr('class','link')
    .attr('d', d=>{
      const s = nodes.find(n=>n.id===d.source);
      const t = nodes.find(n=>n.id===d.target);
      return `M${s.x},${s.y} C${(s.x+t.x)/2},${s.y} ${(s.x+t.x)/2},${t.y} ${t.x},${t.y}`;
    })
    .attr('fill','none')
    .attr('stroke','#333')
    .attr('stroke-width',1.5)
    .attr('marker-end','url(#arrow)');

  // Arrow marker
  svg.append('defs').append('marker')
    .attr('id','arrow')
    .attr('viewBox','0 -5 10 10')
    .attr('refX',10)
    .attr('refY',0)
    .attr('markerWidth',6)
    .attr('markerHeight',6)
    .attr('orient','auto')
    .append('path')
    .attr('d','M0,-5L10,0L0,5')
    .attr('fill','#333');

  // Export SVG as string to console for embedding
  console.log(svg.node().outerHTML);

  // If running in browser, append to body
  if (typeof document !== 'undefined') document.body.appendChild(svg.node());
})();