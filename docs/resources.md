# Resources

Open-source pipelines, bioinformatics tools, and useful links from the Chang Ye Lab.

<div class="resources-grid">
  <div class="resource-section">
    <h2>RNA Modification Pipelines</h2>
    <ul>
      <li><a href="https://github.com/yclab/m5C-UBSseq"><strong>m5C-UBSseq</strong></a> <span class="resource-badge resource-badge--mod">m<sup>5</sup>C</span><span class="sep">—</span> Ultrafast bisulfite sequencing for m<sup>5</sup>C detection.</li>
      <li><a href="https://github.com/yclab/pseudoU-BIDseq"><strong>pseudoU-BIDseq</strong></a> <span class="resource-badge resource-badge--mod">Ψ</span><span class="sep">—</span> Single-base-resolution pseudouridine (Ψ) detection pipeline.</li>
      <li><a href="https://github.com/yclab/m6A-SACseq"><strong>m6A-SACseq</strong></a> <span class="resource-badge resource-badge--mod">m<sup>6</sup>A</span><span class="sep">—</span> Optimized protocol &amp; pipeline for m<sup>6</sup>A-SAC-seq.</li>
      <li><a href="https://github.com/yclab/m6A-CAMseq"><strong>m6A-CAMseq</strong></a> <span class="resource-badge resource-badge--mod">m<sup>6</sup>A</span><span class="sep">—</span> Pipeline for m<sup>6</sup>A-CAM-seq analysis.</li>
      <li><a href="https://github.com/yclab/m6A-eTAMseq"><strong>m6A-eTAMseq</strong></a> <span class="resource-badge resource-badge--mod">m<sup>6</sup>A</span><span class="sep">—</span> Enzymatic method for assaying m<sup>6</sup>A at single-base resolution.</li>
      <li><a href="https://github.com/yclab/pseudoU-PUMseq"><strong>pseudoU-PUMseq</strong></a> <span class="resource-badge resource-badge--mod">Ψ</span><span class="sep">—</span> Ψ-PUMseq pipeline for pseudouridine detection.</li>
      <li><a href="https://github.com/yclab/dichromat"><strong>dichromat</strong></a> <span class="resource-badge resource-badge--mod">m<sup>6</sup>A · m<sup>5</sup>C</span><span class="sep">—</span> Containerized conversion sequencing (eTAM-seq, CAM-seq, GLORI, BS-seq): competitive mapping, site-calling &amp; reporting.</li>
      <li><a href="https://github.com/yclab/trichromat"><strong>trichromat</strong></a> <span class="resource-badge resource-badge--tpl">template</span><span class="sep">—</span> Shared base template for conversion-sequencing pipelines (<code>eTAM-seq</code>, <code>CAM-seq</code>, <code>UBS-seq</code>).</li>
    </ul>
  </div>

  <div class="resource-section">
    <h2>Analysis &amp; NGS Tools</h2>
    <ul>
      <li><a href="https://github.com/y9c/countmut"><strong>countmut</strong></a> <span class="resource-badge resource-badge--tool">C / Python</span><span class="sep">—</span> Ultra-fast strand-aware mutation &amp; pileup counter (succeeds <code>mpileup</code>, <code>cpup</code>, <code>pbr</code>).</li>
      <li><a href="https://github.com/y9c/coralsnake"><strong>coralsnake</strong></a> <span class="resource-badge resource-badge--tool">RNA</span><span class="sep">—</span> Exon-aware RNA liftover, variant, metagene &amp; motif pipeline (succeeds <code>metagene</code>, <code>variant</code>).</li>
      <li><a href="https://github.com/y9c/sanger"><strong>sanger</strong></a> <span class="resource-badge resource-badge--tool">Sanger</span><span class="sep">—</span> Sanger sequencing toolkit: chromatogram QC, calling, assembly &amp; MCP.</li>
      <li><a href="https://github.com/y9c/cutseq"><strong>cutseq</strong></a> <span class="resource-badge resource-badge--tool">NGS</span><span class="sep">—</span> Automatic adapter trimming for NGS data.</li>
      <li><a href="https://github.com/y9c/igvplot"><strong>igvplot</strong></a> <span class="resource-badge resource-badge--tool">Plot</span><span class="sep">—</span> IGV-style BAM pileup, sashimi &amp; modification plots in matplotlib.</li>
      <li><a href="https://github.com/y9c/scifig"><strong>scifig</strong></a> <span class="resource-badge resource-badge--tool">Figure</span><span class="sep">—</span> Publication-grade scientific figures with matplotlib.</li>
      <li><a href="https://github.com/y9c/webblast"><strong>webblast</strong></a> <span class="resource-badge resource-badge--tool">CLI</span><span class="sep">—</span> NCBI BLAST client CLI with caching &amp; colored output.</li>
      <li><a href="https://github.com/y9c/treeio"><strong>treeio</strong></a> <span class="resource-badge resource-badge--tool">Phylo</span><span class="sep">—</span> Pure Python parser for phylogenetic tree format I/O.</li>
    </ul>
  </div>

  <div class="resource-section">
    <h2>Lineage &amp; Other Pipelines</h2>
    <ul>
      <li><a href="https://github.com/yclab/SLOTH"><strong>SLOTH</strong></a> <span class="resource-badge resource-badge--mod">Lineage</span><span class="sep">—</span> Single-cell lineage tracing on targeted hypermutation.</li>
      <li><a href="https://github.com/yclab/scmd-calmorph"><strong>scmd-calmorph</strong></a> <span class="resource-badge resource-badge--tool">Morphology</span><span class="sep">—</span> Quantify morphological traits of budding yeast.</li>
      <li><a href="https://github.com/y9c/MultiQC_readsStats"><strong>MultiQC_readsStats</strong></a> <span class="resource-badge resource-badge--tool">QC</span><span class="sep">—</span> MultiQC plugin for sequencing read statistics.</li>
      <li><a href="https://github.com/y9c/lc96parser"><strong>lc96parser</strong></a> <span class="resource-badge resource-badge--tool">qPCR</span><span class="sep">—</span> Convert Roche LC96P files into RDML and Excel CT tables.</li>
      <li><a href="https://github.com/y9c/binstat"><strong>binstat</strong></a> <span class="resource-badge resource-badge--tool">Rust</span><span class="sep">—</span> Fast genomic bin statistics in Rust.</li>
      <li><a href="https://github.com/y9c/llmtop"><strong>llmtop</strong></a> <span class="resource-badge resource-badge--tpl">AI</span><span class="sep">—</span> Real-time terminal dashboard for LLM inference servers.</li>
    </ul>
  </div>

  <div class="resource-section">
    <h2>Lab &amp; PolyU Links</h2>
    <ul>
      <li><a href="https://github.com/yclab"><strong>Chang Ye Lab on GitHub</strong></a><span class="sep">—</span> Lab GitHub organization (<code>yclab</code>)</li>
      <li><a href="https://github.com/y9c"><strong>Chang Ye on GitHub</strong></a><span class="sep">—</span> Personal repositories &amp; tools (<code>y9c</code>)</li>
      <li><a href="https://scholar.google.com/citations?user=-kbjMS8AAAAJ"><strong>Google Scholar</strong></a><span class="sep">—</span> Publication &amp; citation profile</li>
      <li><a href="https://www.polyu.edu.hk/en/">The Hong Kong Polytechnic University</a></li>
      <li><a href="https://www.polyu.edu.hk/ls/">Department of Life Sciences (LS)</a></li>
      <li><a href="https://www.lib.polyu.edu.hk/">PolyU University Library</a></li>
    </ul>
  </div>
</div>
