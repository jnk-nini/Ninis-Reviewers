/* Study notes. Wording follows the lesson slides (Digital Arts and Technology PDF/PPT and Reading Images PPT).
   <b class="k"> marks a key term: these become tap-to-reveal blanks in Recall mode. */
window.LESSONS = {
  1: { name: "Digital Arts and Technology", short: "Lesson 1" },
  2: { name: "Reading Images, Symbolism, Meaning & Context, Visual Communication", short: "Lesson 2" }
};

window.TOPICS = [
  { id: "intro",    lesson: 1, icon: "🖥️", name: "Intro to Digital Arts & Technology" },
  { id: "photo",    lesson: 1, icon: "📷", name: "Digital Photography & File Formats" },
  { id: "thirds",   lesson: 1, icon: "▦",  name: "Rule of Thirds" },
  { id: "light",    lesson: 1, icon: "💡", name: "Lighting & Lighting Techniques" },
  { id: "hours",    lesson: 1, icon: "🌅", name: "Golden Hour & Blue Hour" },
  { id: "hardsoft", lesson: 1, icon: "🔦", name: "Hard Light vs Soft Light" },
  { id: "mood",     lesson: 1, icon: "🎭", name: "Lighting & Mood, Tips, Activity" },
  { id: "visarts",  lesson: 2, icon: "👁️", name: "Intro to Reading Visual Arts" },
  { id: "viscom",   lesson: 2, icon: "📣", name: "Visual Communication & Colors" },
  { id: "typo",     lesson: 2, icon: "🔤", name: "Typography, Layout & Composition" },
  { id: "levels",   lesson: 2, icon: "🪜", name: "Reading Images: 4 Levels" },
  { id: "elements", lesson: 2, icon: "🎨", name: "Elements Used in Reading Images" },
  { id: "symbol",   lesson: 2, icon: "🕊️", name: "Symbolism" },
  { id: "context",  lesson: 2, icon: "🌏", name: "Meaning and Context" }
];

window.NOTES = {

intro: {
  must: [
    "Digital art = artistic works <b>created, modified, presented, or distributed</b> using digital technologies and computer systems.",
    "Traditional art uses physical media: canvas, paint, charcoal, clay.",
    "Digital art utilizes 6 tools: Computers, Cameras, Graphic Tablets, Smartphones, Artificial Intelligence, Specialized Software.",
    "7 examples: Digital Photography, Graphic Design, Digital Painting, Animation, 3D Modeling, Video Art, AI-Generated Art.",
    "Technology changed how artists: Create, Edit, Share, Collaborate globally, Reach larger audiences.",
    "Apps: Adobe Photoshop, Adobe Illustrator, Canva, Figma, Blender, Midjourney, DALL-E, Microsoft Designer."
  ],
  html: `
<h4>Lesson objectives</h4>
<p>At the end of this lesson, students should be able to:</p>
<ul>
<li>Explain the relationship between art and technology.</li>
<li>Discuss the evolution of digital arts.</li>
<li>Analyze various forms of digital artistic expression.</li>
<li>Apply principles of visual arts using modern digital tools.</li>
<li>Evaluate the impact of computer technologies and artificial intelligence on artistic creation.</li>
<li>Create digital artworks using industry-standard software and emerging technologies.</li>
</ul>

<h4>I. Introduction to Digital Arts and Technology</h4>
<p class="def"><b class="k">Digital art</b> refers to artistic works that are <b class="k">created, modified, presented, or distributed</b> using digital technologies and computer systems.</p>
<p>Unlike <b class="k">traditional art</b> that uses <b class="k">physical media</b> such as canvas, paint, charcoal, and clay, digital art utilizes:</p>
<div class="cols">
<ul>
<li>Computers</li><li>Cameras</li><li><b class="k">Graphic Tablets</b></li>
<li>Smartphones</li><li><b class="k">Artificial Intelligence</b></li><li>Specialized Software</li>
</ul>
</div>
<p>Examples of digital art include:</p>
<ul>
<li>Digital Photography</li><li>Graphic Design</li><li>Digital Painting</li><li>Animation</li>
<li><b class="k">3D Modeling</b></li><li>Video Art</li><li><b class="k">AI-Generated Art</b></li>
</ul>

<h4>Technology and Artistic Expression</h4>
<p>Technology has changed how artists:</p>
<ul>
<li>Create artworks</li><li>Edit visual content</li><li>Share artistic creations</li>
<li>Collaborate <b class="k">globally</b></li><li>Reach larger <b class="k">audiences</b></li>
</ul>
<p>Today, artists may work entirely in <b class="k">digital environments</b> using applications such as:</p>
<ul>
<li>Adobe Photoshop</li><li>Adobe Illustrator</li><li>Canva</li><li>Figma</li>
<li>Blender</li><li>Midjourney</li><li>DALL-E</li><li>Microsoft Designer</li>
</ul>
<div class="tip"><b>Memory trick:</b> The 4 verbs in the definition are <b>C-M-P-D</b>: "<i>Create, Modify, Present, Distribute</i>". Think "<b>C</b>an <b>M</b>y <b>P</b>icture <b>D</b>ance?"</div>
<div class="tip"><b>Memory trick (what technology changed):</b> <b>C-E-S-C-R</b>: Create, Edit, Share, Collaborate, Reach. "<b>C</b>ats <b>E</b>at <b>S</b>ushi, <b>C</b>ats <b>R</b>elax."</div>
<div class="trap"><b>Exam trap:</b> Charcoal, clay, canvas and paint are <b>traditional</b> (physical) media, never digital art tools. Graphic tablets and smartphones <b>are</b> digital art tools.</div>
`},

photo: {
  must: [
    "Digital photography = capturing images using <b>digital sensors</b> rather than traditional photographic film; stored electronically, editable with software.",
    "Traditional photography uses: Film, Darkrooms, Chemical processing.",
    "Digital photography uses: Digital cameras, Smartphones, Image editing software.",
    "Camera Sensor: captures light and converts it into digital information. Examples: CMOS Sensor, CCD Sensor.",
    "Resolution = number of pixels in an image. 1920 × 1080 = 2,073,600 pixels. Higher = more detail, better print quality.",
    "JPEG (Joint Photographic Experts Group) = LOSSY, small files, photos/websites/social media/email attachments.",
    "PNG (Portable Network Graphics) = LOSSLESS, transparency, patent-free replacement for GIF; graphics, logos, screenshots, web design."
  ],
  html: `
<h4>Digital Photography</h4>
<p class="def"><b class="k">Digital photography</b> is the process of capturing images using <b class="k">digital sensors</b> rather than traditional photographic film. These images are stored <b class="k">electronically</b> and can be edited using software.</p>

<h4>Evolution of Photography</h4>
<table class="tbl"><thead><tr><th>Traditional Photography uses</th><th>Digital Photography uses</th></tr></thead>
<tbody>
<tr><td>Film</td><td>Digital cameras</td></tr>
<tr><td>Darkrooms</td><td>Smartphones</td></tr>
<tr><td>Chemical processing</td><td>Image editing software</td></tr>
</tbody></table>

<h4>Components of Digital Photography</h4>
<p><b class="k">Camera Sensor</b>: captures <b class="k">light</b> and converts it into digital information.</p>
<p>Examples: <b class="k">CMOS Sensor</b> and <b class="k">CCD Sensor</b>.</p>
<p><b class="k">Resolution</b>: the number of <b class="k">pixels</b> in an image.</p>
<p class="ex">Example: 1920 × 1080 = <b class="k">2,073,600</b> pixels</p>
<p>Higher resolutions generally provide:</p>
<ul><li>More detail</li><li>Better print quality</li></ul>

<h4>File Formats</h4>
<div class="vs">
<div class="vs-a">
<h5>JPEG <small>(Joint Photographic Experts Group)</small></h5>
<ul>
<li>Small file size, commonly used online, compressed quality.</li>
<li>Uses <b class="k">lossy compression</b>, which reduces file size by removing some image data.</li>
<li>Produces much smaller files compared to uncompressed formats.</li>
<li>Ideal for: digital photos, websites, social media images, email attachments.</li>
</ul>
</div>
<div class="vs-b">
<h5>PNG <small>(Portable Network Graphics)</small></h5>
<ul>
<li>An image file format developed as an improved, <b class="k">patent-free</b> replacement for the older <b class="k">GIF</b> format.</li>
<li>High quality. Supports transparency.</li>
<li>Uses <b class="k">lossless compression</b>, meaning no image quality is lost when the file is saved.</li>
<li>Maintains sharp details and crisp text.</li>
<li>Supports <b class="k">transparent backgrounds</b>.</li>
<li>Ideal for graphics, logos, screenshots, and web design.</li>
</ul>
</div>
</div>
<div class="tip"><b>Memory trick:</b> <b>JPEG = "J</b>ust <b>P</b>ixels <b>E</b>scaping <b>G</b>one" → it <b>loses</b> data (lossy). <b>PNG = "P</b>erfect, <b>N</b>o loss, <b>G</b>lass background" → lossless + transparent.</div>
<div class="tip"><b>Memory trick:</b> Traditional = <b>F-D-C</b> (Film, Darkrooms, Chemicals). Digital = <b>C-S-S</b> (Cameras, Smartphones, Software).</div>
<div class="trap"><b>Exam traps:</b> CMOS and CCD are <b>camera sensors</b>, not file formats. PNG replaced <b>GIF</b> (not JPEG). Resolution is about <b>pixels</b>, not file size.</div>
`},

thirds: {
  must: [
    "Rule of Thirds = Principle of Good Photography #1: divides an image into <b>nine</b> sections; subjects placed near intersection points.",
    "Made with two horizontal lines and two vertical lines (nine equal sections).",
    "The four intersection points = power points or points of interest.",
    "Why: balance, visual appeal, guide the viewer's eye naturally, add interest and movement, avoid dull centered compositions.",
    "Landscape: don't put horizon in the middle. Sky = top third + land = bottom two-thirds (or the reverse).",
    "Portrait: eyes near the top horizontal line. Wildlife: bird looking right → place on the LEFT third (looking space).",
    "Street: put a person, vehicle, or object on an intersection point → dynamic and engaging.",
    "Quick tips: turn on grid, subjects on intersections, horizons on top/bottom third, leave space where subject looks/moves, rule = guide, not a limitation."
  ],
  html: `
<h4>Principles of Good Photography: 1. Rule of Thirds</h4>
<p class="def"><b class="k">Rule of Thirds</b> divides an image into <b class="k">nine</b> sections. Subjects should be placed near <b class="k">intersection points</b>.</p>
<p>The Rule of Thirds is one of the most important principles of photographic <b class="k">composition</b>. It helps photographers create balanced, interesting, and visually appealing images.</p>
<p>Imagine dividing a photograph into <b>nine equal sections</b> using <b class="k">two horizontal lines</b> and <b class="k">two vertical lines</b>.</p>
<figure class="no-tts thirds-fig" aria-label="Rule of thirds grid with four power points">
<svg viewBox="0 0 300 200" role="img"><rect x="1" y="1" width="298" height="198" rx="8" class="g-bg"/>
<line x1="100" y1="0" x2="100" y2="200" class="g-l"/><line x1="200" y1="0" x2="200" y2="200" class="g-l"/>
<line x1="0" y1="66.7" x2="300" y2="66.7" class="g-l"/><line x1="0" y1="133.3" x2="300" y2="133.3" class="g-l"/>
<circle cx="100" cy="66.7" r="9" class="g-p"/><circle cx="200" cy="66.7" r="9" class="g-p"/>
<circle cx="100" cy="133.3" r="9" class="g-p"/><circle cx="200" cy="133.3" r="9" class="g-p"/>
<text x="150" y="104" class="g-t">9 equal sections</text></svg>
<figcaption>2 horizontal + 2 vertical lines = 9 sections and <b>4 power points</b> (yellow).</figcaption>
</figure>
<p>The <b>four points where the lines intersect</b> are called <b class="k">power points</b> or <b class="k">points of interest</b>. Instead of placing the subject in the exact center of the frame, photographers place important elements along these lines or at these intersection points.</p>

<h4>Why Use the Rule of Thirds?</h4>
<ul>
<li>Create balance in a photograph</li>
<li>Make images more visually appealing</li>
<li>Guide the viewer's eye naturally</li>
<li>Add interest and movement</li>
<li>Avoid dull, centered compositions</li>
</ul>

<h4>Example 1: Landscape Photography</h4>
<p><b>Less effective composition:</b> horizon placed in the <b class="k">middle</b>. The image may look static or uninteresting.</p>
<p><b>Better composition:</b> Top third = Sky, bottom two thirds = Land; <i>or</i> top two thirds = Sky, bottom third = Land. This emphasizes either the sky or the landscape.</p>

<h4>Example 2: Portrait Photography</h4>
<p>When photographing a person: place the subject's <b>eyes</b> near the <b class="k">top horizontal line</b>.</p>
<ul>
<li><b class="k">The Eye Line Rule</b>: the human eye naturally gravitates toward the upper-third line of a photograph. In close-up or tight shots, placing the subject's eyes along the top horizontal line makes the portrait instantly more engaging.</li>
<li><b>The Intersections (Power Points):</b> for a dynamic, off-center look, align the <b class="k">dominant eye</b> (the one closest to the camera) directly on one of the top intersection points.</li>
<li><b>Body Alignment:</b> in wider portrait or profile shots, align the subject's spine or body along either the left or right vertical third lines. This leaves open <b class="k">negative space</b> in the direction they are looking, creating a natural sense of breathing room and narrative balance.</li>
</ul>

<h4>Example 3: Wildlife Photography</h4>
<p>If a bird is looking to the right: place the bird on the <b class="k">left third</b> of the image. This leaves "<b class="k">looking space</b>" for the viewer's eyes to follow.</p>
<ul>
<li><b>The "Looking Room" Rule (Negative Space):</b> when an animal is looking toward the left or right, place the animal along the <i>opposite</i> vertical third line. Placing the cheetah on the far left gridline leaves the remaining two-thirds of the image open for the cat to "look into". This builds anticipation and context.</li>
<li><b>Locking Onto the Eyes:</b> for tight closeups or profile shots, the intersection points are reserved for the animal's eyes. In the crane and lion examples, the eye sits on an upper intersection crosshair, immediately drawing attention to the animal's expression.</li>
<li><b>Capturing Dynamic Action:</b> for birds in flight or running predators, placing the animal on a third line rather than the center gives them visual space to "move into." In the eagle example, the bird's body sits along a vertical third, making the flight path feel energetic and alive.</li>
</ul>

<h4>Example 4: Street Photography</h4>
<p>Place a person, vehicle, or object at one of the intersection points. This creates a <b>dynamic and engaging</b> composition.</p>
<ul>
<li><b>Isolating the Lone Pedestrian:</b> placing a single walking subject along the left or right vertical third gridlines creates a sense of <b class="k">journey and narrative</b>. Leaving the remaining two-thirds open (pink umbrella and orange wall examples) builds dramatic negative space.</li>
<li><b>Working with Geometry and Architecture:</b> aligning architectural elements (the edge of a building, a shadow line, or a wall pattern) along a third line lets you lock a human subject right onto an intersection point for maximum impact.</li>
<li><b>Leading Action into the Frame:</b> if a person is walking or cycling, placing them on a third line provides "<b class="k">lead room</b>" or breathing space in front of them, which prevents the action from feeling cut off by the edge of the photograph.</li>
</ul>

<h4>Advantages of the Rule of Thirds</h4>
<ul>
<li>Creates balanced images</li><li>Enhances visual appeal</li><li>Directs viewer attention</li>
<li>Easy to apply</li><li>Works for most photography genres</li>
</ul>
<h4>Applications in Digital Photography</h4>
<p>Commonly used in: Portrait, Landscape, Travel, Wildlife, and Mobile Photography; Social Media Content Creation; Digital Marketing.</p>
<p>Most smartphone cameras (Samsung, iPhone, Google Pixel, etc.) allow users to enable a <b class="k">grid overlay</b> that displays the Rule of Thirds lines while taking photos.</p>
<h4>Quick Tips</h4>
<ol>
<li>Turn on the camera grid.</li>
<li>Place subjects on grid intersections.</li>
<li>Align horizons with the top or bottom third.</li>
<li>Leave space in the direction a subject is looking or moving.</li>
<li>Use the rule as a <b class="k">guide</b>, not a limitation.</li>
</ol>
<div class="tip"><b>Memory trick:</b> "<b>2 + 2 = 9 and 4</b>": 2 horizontal + 2 vertical lines make <b>9</b> sections and <b>4</b> power points.</div>
<div class="tip"><b>Memory trick (direction):</b> Subject faces RIGHT → put it on the LEFT. Always leave room <b>in front of the eyes / in front of the motion</b>.</div>
<div class="trap"><b>Exam trap:</b> "Rule of <i>thirds</i>" does <b>not</b> mean 3 sections. It means <b>nine</b> sections (thirds both ways). The horizon in the middle is the <b>less effective</b> composition.</div>
`},

light: {
  must: [
    "Principle of Good Photography #2: Lighting = the use and control of light when taking a photograph.",
    "Light determines how a subject appears: brightness, color, mood, texture, shape, and detail.",
    "Photography literally means \"drawing with light\". Without light, a camera cannot capture an image.",
    "Good lighting: highlight the subject, create depth and dimension, reveal textures and details, set the mood, improve image quality, direct the viewer's attention.",
    "Bright lighting → cheerful and energetic. Dim lighting → dramatic, mysterious, or emotional.",
    "Natural light (sun: sunrise, daylight, sunset): free, realistic colors, outdoor. Artificial light (flash, LED, studio lights, street lamps): control, indoors/night, consistent.",
    "Front = in front (Light → Subject → Camera), reduced shadows, ID photos. Side = from the side (90°), texture, depth, dramatic shadows.",
    "Back = behind the subject (Camera → Subject → Light), silhouettes. Top = from above, shadows below facial features, midday sunlight."
  ],
  html: `
<h4>Principles of Good Photography: 2. Lighting</h4>
<p class="def"><b class="k">Lighting</b> refers to the use and control of light when taking a photograph. It is one of the most important principles of photography because light determines how a subject appears in terms of <b>brightness, color, mood, texture, shape, and detail</b>.</p>
<p>Photography literally means "<b class="k">drawing with light</b>." Without light, a camera cannot capture an image.</p>
<h4>Why is Lighting Important?</h4>
<p>Good lighting helps photographers:</p>
<ul>
<li>Highlight the subject</li><li>Create depth and dimension</li><li>Reveal textures and details</li>
<li>Set the mood of the photograph</li><li>Improve image quality</li><li>Direct the viewer's attention</li>
</ul>
<p>For example: <b>Bright</b> lighting often creates a <b class="k">cheerful and energetic</b> mood. <b>Dim</b> lighting can create a <b class="k">dramatic, mysterious, or emotional</b> atmosphere.</p>

<h4>Natural Light vs Artificial Light</h4>
<div class="vs">
<div class="vs-a">
<h5>☀️ Natural Light</h5>
<p><b class="k">Natural light</b> comes from the <b class="k">sun</b>. Examples: sunrise, daylight, sunset.</p>
<p><b>Advantages:</b></p>
<ul><li>Free and readily available</li><li>Produces realistic colors</li><li>Suitable for outdoor photography</li></ul>
<p><b>Examples:</b> Landscape photography, Nature photography, Travel photography.</p>
</div>
<div class="vs-b">
<h5>💡 Artificial Light</h5>
<p><b class="k">Artificial light</b> is produced by <b class="k">man-made sources</b>. Examples: flash, LED light, studio lights, street lamps.</p>
<p><b>Advantages:</b></p>
<ul><li>Better control over brightness</li><li>Can be used indoors or at night</li><li>Consistent lighting conditions</li></ul>
<p><b>Examples:</b> Studio portraits, Product photography, Event photography.</p>
</div>
</div>

<h4>Common Lighting Techniques</h4>
<div class="tech">
<h5>1. Front Lighting</h5>
<p>The light is positioned <b class="k">in front of</b> the object. Bright and clear images, reduced shadows, good for <b class="k">identification photos</b>.</p>
<p class="flow">Light → Subject → Camera</p>
<p>Front lighting occurs when the light source is directly in front of the subject, positioned from the photographer's point of view. It illuminates the entire face or scene evenly, minimizing shadows and texture.</p>
<ul>
<li><b>Flat Presentation:</b> because the light strikes head-on, shadows fall directly behind the subject out of view. This minimizes skin blemishes, lines, and wrinkles, making it highly popular for <b>beauty and commercial photography</b>.</li>
<li><b>High Symmetry:</b> it emphasizes facial structures symmetrically rather than using shadow depths to carve out features.</li>
<li><b class="k">Catchlights</b>: front lighting consistently creates bright, attractive reflections (catchlights) directly in the center of the subject's pupils, adding life to the eyes.</li>
</ul>
</div>
<div class="tech">
<h5>2. Side Lighting</h5>
<p>The light source comes from the <b class="k">side</b>. Enhances texture, creates depth, produces dramatic shadows. Example: portrait photography, fine art photography.</p>
<p class="flow">Light ↓ Subject → Camera</p>
<p>Side lighting (often called <b class="k">split lighting</b> or "<b class="k">hatchet lighting</b>") occurs when the light source is placed at a <b class="k">90-degree</b> angle directly to the side of the subject. This cleanly bisects the face down the bridge of the nose, casting one exact half in bright highlight while leaving the other half in deep shadow.</p>
<ul>
<li><b>High Drama and Mystery:</b> by blacking out large portions of the facial features, it creates a moody, brooding, or cinematic "<b class="k">film noir</b>" aesthetic.</li>
<li><b>Accentuates Texture:</b> unlike flat front lighting, the hard, grazing angle of a side light heavily exaggerates skin texture, bone structure, and fine details.</li>
<li><b class="k">Slimming Effect</b>: because half of the face disappears into darkness, it is frequently used to make wider faces look narrower.</li>
</ul>
</div>
<div class="tech">
<h5>3. Backlighting</h5>
<p>The light source is <b class="k">behind</b> the subject. Produces <b class="k">silhouettes</b>, creates dramatic effects, highlights outlines. Example: a person standing in front of a sunset.</p>
<p class="flow">Camera → Subject → Light</p>
<p>Backlighting occurs when the primary light source is placed directly behind the subject, facing toward the camera. This places the front of the subject in shadow while casting a brilliant glow around their edges.</p>
<ul>
<li><b>The Silhouette Effect:</b> if you expose your camera settings for the bright background, your subject will transform into a crisp, dark shape. Perfect for emphasizing dramatic body outlines, poses, or architectural shapes against a sunset sky.</li>
<li><b class="k">Rim Lighting</b> (The <b class="k">Halo Effect</b>): if you use a reflector or a subtle fill flash to light the subject's face, backlighting creates a beautiful "rim light" or halo of light that traces their hair and shoulders. This separates the subject cleanly from a dark backdrop.</li>
<li><b class="k">Lens Flare</b> &amp; Glow: allowing the light to bleed directly into the lens elements creates a soft, hazy look with warm circles of light (lens flare). It adds a romantic, ethereal, or nostalgic mood to portraits.</li>
</ul>
</div>
<div class="tech">
<h5>4. Top Lighting</h5>
<p>The light comes from <b class="k">above</b>. Creates shadows below facial features. Common during <b class="k">midday</b> sunlight.</p>
<p>Top lighting occurs when the primary light source is placed directly above the subject, shining straight down. This angle replicates the harsh overhead sun at noon or a single streetlamp at night.</p>
<ul>
<li><b>The "<span class="k">Raccoon Eyes</span>" Effect:</b> because the light strikes from straight above, the brow bone casts deep, dark shadows directly into the eye sockets. This completely obscures the subject's eyes, creating an anonymous, skeletal, or sinister appearance.</li>
<li><b>Heavy Structural Shadows:</b> long shadows are cast straight downward beneath the nose, lips, and chin. It heavily accentuates the cheekbones, collarbones, and shoulder alignment.</li>
<li><b>High-Drama or Thriller Aesthetic:</b> due to its aggressive and unflattering nature on facial features, top lighting is <b>rarely used in traditional beauty portraiture</b>. Instead, it is highly favored in cinematic thrillers, horror films, or athletic portraiture to convey mystery, fatigue, intensity, or danger.</li>
</ul>
</div>
<div class="tip"><b>Memory trick (order):</b> <b>F-S-B-T</b> = Front, Side, Back, Top. "<b>F</b>ind <b>S</b>ome <b>B</b>right <b>T</b>orches." Match by keyword: Front = <b>ID photo</b>, Side = <b>90° / split</b>, Back = <b>silhouette / sunset</b>, Top = <b>midday / raccoon eyes</b>.</div>
<div class="tip"><b>Memory trick (diagrams):</b> Front: the <b>Light</b> stands with the camera (Light → Subject → Camera). Back: the <b>Light</b> is at the far end (Camera → Subject → Light).</div>
<div class="trap"><b>Exam traps:</b> Natural light = <b>sun</b> only; flash, LED, studio lights and street lamps are <b>artificial</b>. Rim light / halo and lens flare belong to <b>backlighting</b>. Raccoon eyes belong to <b>top lighting</b>. Split/hatchet lighting = <b>side lighting</b>.</div>
`},

hours: {
  must: [
    "Golden hour (magic hour) = brief period shortly after sunrise or right before sunset when the sun sits very low in the sky.",
    "Light travels through a thicker layer of atmosphere → shorter blue wavelengths scattered away → soft, warm, diffused light (yellows, oranges, deep reds).",
    "Why photographers love golden hour: Flattering Softness, Long Dimensional Shadows, Perfect Dynamic Effects (rim lighting, lens flares, silhouettes).",
    "Blue hour = twilight window roughly 20 to 40 minutes right after sunset (or just before sunrise); sun is 4 to 6 degrees below the horizon.",
    "Blue hour palette = cool blues, indigos, and violet hues.",
    "Why blue hour is spectacular: Warm-Cold Color Contrast, Perfect for Long Exposures, Deeply Atmospheric Mood (calm, cinematic, quiet, slightly mysterious)."
  ],
  html: `
<h4>Golden Hour</h4>
<p class="def"><b class="k">Golden hour</b> (sometimes called the <b class="k">magic hour</b>) is the brief period shortly <b>after sunrise</b> or right <b>before sunset</b> when the sun sits very low in the sky.</p>
<p>Because the sunlight must travel through a thicker layer of the Earth's <b class="k">atmosphere</b>, shorter <b class="k">blue wavelengths</b> of light are scattered away. This leaves behind a palette of <b class="k">soft, warm, diffused light</b> dominated by brilliant yellows, oranges, and deep reds.</p>
<h5>Why Photographers Love Golden Hour</h5>
<ul>
<li><b>Flattering Softness:</b> unlike the harsh midday sun that beams straight down and creates ugly, deep shadows under the eyes and nose, golden hour light strikes at a low angle. It naturally diffuses, blending away skin imperfections and preventing <b class="k">overexposure</b>.</li>
<li><b>Long, Dimensional Shadows:</b> the low angle of the sun stretches out shadows across landscapes, city streets, and fields. These long shadows give flat surfaces a massive sense of scale, texture, and <b>three-dimensional depth</b>.</li>
<li><b>Perfect Dynamic Effects:</b> the ultimate time to experiment with lighting angles. Placing the sun behind your subject yields an ethereal halo of <b>rim lighting</b> or beautiful <b>lens flares</b>. Facing the camera into the sun while exposing for the background results in crisp, high-contrast <b>silhouettes</b>.</li>
</ul>

<h4>Blue Hour</h4>
<p class="def"><b class="k">Blue hour</b> is the magical <b class="k">twilight</b> window occurring roughly <b class="k">20 to 40 minutes</b> right <b>after sunset</b> (or just before sunrise) when the sun dips between <b class="k">4 and 6 degrees below the horizon</b>. With the sun gone, the sky shifts into a deep, saturated palette of <b class="k">cool blues, indigos, and violet hues</b>.</p>
<h5>Why Blue Hour is Spectacular</h5>
<ul>
<li><b>The <span class="k">Warm-Cold Color Contrast</span>:</b> blue hour truly shines when paired with artificial lighting. The warm, fiery orange and yellow glow from streetlamps, skyscrapers, and headlights creates a striking, high-contrast color dynamic against the deep blue sky.</li>
<li><b>Perfect for <span class="k">Long Exposures</span>:</b> because ambient light drops significantly, your camera is forced into longer <b>shutter speeds</b>. This makes it the ultimate time to turn passing traffic into vibrant, streaking <b>light trails</b> or to smooth out choppy ocean waves into a glassy, ethereal mist.</li>
<li><b>Deeply Atmospheric Mood:</b> unlike the energetic warmth of the golden hour, blue hour feels <b>calm, cinematic, quiet, and slightly mysterious</b>.</li>
</ul>
<table class="tbl"><thead><tr><th></th><th>Golden Hour</th><th>Blue Hour</th></tr></thead><tbody>
<tr><td>When</td><td>Shortly after sunrise / right before sunset</td><td>20 to 40 min after sunset (or just before sunrise)</td></tr>
<tr><td>Sun position</td><td>Very low in the sky</td><td>4 to 6 degrees below the horizon</td></tr>
<tr><td>Colors</td><td>Yellows, oranges, deep reds (warm)</td><td>Blues, indigos, violet hues (cool)</td></tr>
<tr><td>Mood</td><td>Energetic warmth</td><td>Calm, cinematic, quiet, slightly mysterious</td></tr>
</tbody></table>
<div class="tip"><b>Memory trick:</b> <b>Golden</b> = sun still <b>up</b> (low) = <b>warm</b>. <b>Blue</b> = sun already <b>down</b> (4–6° below) = <b>cool</b>. Blue hour numbers: "<b>20–40 minutes, 4–6 degrees</b>". Both pairs go up by 2: 2-4 → 20-40, 4-6.</div>
<div class="trap"><b>Exam trap:</b> The sun is <b>below</b> the horizon during blue hour (not above). Golden hour's other name is <b>magic hour</b>.</div>
`},

hardsoft: {
  must: [
    "Hard light = light source physically SMALL relative to the subject → stark, razor-sharp shadow edges, intense high-contrast highlights.",
    "Hard light traits: Razor-Sharp Edge Transitions (narrow penumbra), Aggressive Texture Enhancement, Gobo and Shadow Patterns, High-Contrast Narrative (great in black and white).",
    "Soft light = light source physically LARGE relative to the subject → smooth, gradual transitions from highlights to shadows (\"wraps\" around the subject).",
    "Soft light traits: Wide \"Gray Zone\", Highly Flattering, Muted Subtle Colors.",
    "Catchlight: hard = tiny pinpoint dot; soft = large distinct white shape.",
    "Mood: hard = aggressive, gritty, cinematic; soft = welcoming, gentle, commercial."
  ],
  html: `
<h4>Hard Light</h4>
<p class="def"><b class="k">Hard light</b> is created when the light source is physically <b class="k">small</b> relative to the subject. It produces <b>stark, razor-sharp shadow edges and intense, high-contrast highlights</b> with almost no transition zone between the bright and dark areas.</p>
<h5>Visual &amp; Emotional Characteristics</h5>
<ul>
<li><b>Razor-Sharp Edge Transitions:</b> in a hard light photo, you can easily trace the exact border where a shadow begins and ends. The transition zone (or <b class="k">penumbra</b>) is incredibly narrow.</li>
<li><b>Aggressive Texture Enhancement:</b> hard light acts like a <b>magnifying glass</b> for surface details. It exaggerates skin texture, clothing fabric, or architectural gritty details, making it a favorite for <b>edgy fashion editorials</b> but demanding high precision from the photographer.</li>
<li><b><span class="k">Gobo</span> and Shadow Patterns:</b> because the light rays travel in a straight, unmodified line, putting objects in front of the light source casts a perfect silhouette pattern onto the subject (such as the <b>window blind effect</b> or <b>tropical leaf shadows</b>).</li>
<li><b>High-Contrast Narrative:</b> hard light feels raw, serious, edgy, and modern. It is highly effective when converted to <b>black and white</b> because it strips away distracting colors and leans entirely on geometric light structures.</li>
</ul>

<h4>Soft Light</h4>
<p class="def"><b class="k">Soft light</b> occurs when the light source is physically <b class="k">large</b> relative to the subject. Instead of stark lines, it creates <b>smooth, gradual transitions from highlights to shadows</b>, naturally "<b class="k">wrapping</b>" around the subject to minimize textures and wrinkles.</p>
<h5>Key Characteristics of Soft Light</h5>
<ul>
<li><b>The Wide "<span class="k">Gray Zone</span>":</b> soft light has a broad gradient zone between the brightest highlight and the darkest shadow. Shadows under the nose, chin, or cheekbones look like gentle fades rather than sharp, dark shapes.</li>
<li><b>Highly Flattering:</b> because the light wraps evenly into dips and textures, it naturally hides skin blemishes, pimples, and wrinkles. It makes subjects look welcoming, comfortable, and approachable.</li>
<li><b>Muted, Subtle Colors:</b> soft light reduces overall contrast. This causes colors to appear beautifully blended, painterly, and subtle rather than aggressively vibrant or saturated.</li>
</ul>

<h4>Direct Comparison Overview</h4>
<table class="tbl"><thead><tr><th>Feature</th><th>Hard Light Side</th><th>Soft Light Side</th></tr></thead><tbody>
<tr><td>Shadow Edge</td><td>Razor-sharp, distinct line</td><td>Blurry, gradual gradient fade</td></tr>
<tr><td>Skin Texture</td><td>Exaggerated wrinkles and pores</td><td>Hidden blemishes and smooth skin</td></tr>
<tr><td>Contrast Level</td><td>Intensely high (deep blacks, hot whites)</td><td>Low to medium (even, uniform tones)</td></tr>
<tr><td>Catchlight (Eye)</td><td>A tiny, pinpoint dot of light</td><td>A large, distinct white shape</td></tr>
<tr><td>Overall Mood</td><td>Aggressive, gritty, cinematic</td><td>Welcoming, gentle, commercial</td></tr>
</tbody></table>

<h4>Key Details to Notice</h4>
<ul>
<li><b>The Highlight-to-Shadow Transition (<span class="k">Roll-off</span>):</b> on the hard light side, the shadow under the nose and chin cuts off abruptly like a stamped ink line. On the soft light side, that exact same shadow behaves like a smooth, hazy gray gradient wrapping around the jaw.</li>
<li><b>The Catchlight in the Eyes:</b> a small, bare hard-light source reflects as a microscopic pinpoint sparkle. A massive <b>softbox or umbrella</b> reflects as a giant, soft white window shape filling out the eye.</li>
<li><b>Surface Imperfections:</b> hard light shoots straight past contours, casting tiny micro-shadows inside every pore or wrinkle, making textures highly visible. Soft light bounces from multiple angles simultaneously, stepping "inside" those tiny micro-textures to fill them with light.</li>
</ul>
<div class="tip"><b>Memory trick:</b> "<b>Small source = Sharp shadows. Large source = Lenient light.</b>" A tiny flashlight is hard; a huge window or softbox is soft.</div>
<div class="tip"><b>Memory trick (catchlights):</b> Hard = <b>dot</b> (tiny pinpoint). Soft = <b>window</b> (large white shape).</div>
<div class="trap"><b>Exam trap:</b> The size that matters is the light source's size <b>relative to the subject</b>, not how bright it is. Penumbra = the transition zone; it is <b>narrow</b> in hard light.</div>
`},

mood: {
  must: [
    "Lighting & Mood: Bright → happy, energetic; Soft → calm, natural; Dim → serious, emotional; Backlighting → dramatic, artistic; Colored → creative, modern.",
    "Lighting is important in: Portrait, Product, Food, Wildlife, Smartphone Photography; Social Media Content Creation; Advertising and Marketing.",
    "Tips: 1) Use natural light when possible (morning, late afternoon); 2) Avoid harsh midday sun; 3) Position your subject carefully; 4) Use reflectors; 5) Adjust camera settings.",
    "Control exposure using: ISO, Aperture, Shutter Speed.",
    "Poor lighting: subject faces away from light, face dark, details lost. Good lighting: faces soft sunlight, features clear, colors vibrant, looks professional.",
    "Activity 1 (Smartphone Cinema Challenge): Phase 1 \"Gritty Noir\" = hard light + side lighting + off-center rule of thirds. Phase 2 \"Commercial Glow\" = soft light + front lighting + centered eye-line."
  ],
  html: `
<h4>Lighting and Mood</h4>
<table class="tbl"><thead><tr><th>Lighting Style</th><th>Mood Created</th></tr></thead><tbody>
<tr><td>Bright Light</td><td>Happy, energetic</td></tr>
<tr><td>Soft Light</td><td>Calm, natural</td></tr>
<tr><td>Dim Light</td><td>Serious, emotional</td></tr>
<tr><td>Backlighting</td><td>Dramatic, artistic</td></tr>
<tr><td>Colored Lighting</td><td>Creative, modern</td></tr>
</tbody></table>

<h4>Applications in Digital Photography</h4>
<p>Lighting is important in:</p>
<ul>
<li>Portrait Photography</li><li>Product Photography</li><li>Food Photography</li><li>Wildlife Photography</li>
<li>Smartphone Photography</li><li>Social Media Content Creation</li><li>Advertising and Marketing</li>
</ul>

<h4>Tips for Better Lighting</h4>
<ol>
<li><b>Use Natural Light When Possible:</b> morning and late afternoon sunlight often produce excellent results.</li>
<li><b>Avoid Harsh Midday Sun:</b> strong overhead sunlight can create unwanted shadows.</li>
<li><b>Position Your Subject Carefully:</b> move the subject relative to the light source to achieve the desired effect.</li>
<li><b>Use <span class="k">Reflectors</span>:</b> reflect light onto the subject to reduce harsh shadows.</li>
<li><b>Adjust Camera Settings:</b> control <b class="k">exposure</b> using <b class="k">ISO</b>, <b class="k">Aperture</b>, and <b class="k">Shutter Speed</b>.</li>
</ol>

<h4>Example Analysis</h4>
<p>Imagine taking a photo of a student outdoors:</p>
<div class="vs">
<div class="vs-a"><h5>❌ Poor Lighting</h5><ul><li>Subject faces away from light</li><li>Face appears dark</li><li>Details are lost</li></ul></div>
<div class="vs-b"><h5>✅ Good Lighting</h5><ul><li>Subject faces soft sunlight</li><li>Facial features are clear</li><li>Colors appear vibrant</li><li>Image looks professional</li></ul></div>
</div>

<h4>Activity 1. The Smartphone Cinema Challenge</h4>
<div class="tech">
<h5>Phase 1: The "Gritty Noir" Portrait (10 Minutes)</h5>
<p>Goal: an intense, dramatic shot using <b class="k">Hard Light</b> and an <b>Off-Center Rule of Thirds</b> composition.</p>
<ul>
<li><b>The Light:</b> turn on a second phone's flashlight. Hold it close to the model's face at a <b>90-degree angle (Side Lighting)</b> without any diffusion. Do not use overhead room lights.</li>
<li><b>The Framing:</b> turn on the Gridlines in the camera app settings. Position the model's body along the left vertical line, with their lit eye resting exactly on the <b>top-left intersection point</b>.</li>
<li><b>The Shot:</b> ensure the shadow line down the nose is razor-sharp. Take the photo.</li>
</ul>
</div>
<div class="tech">
<h5>Phase 2: The "Commercial Glow" Portrait (10 Minutes)</h5>
<p>Goal: a soft, welcoming, and beautifully balanced portrait using <b class="k">Soft Light</b> and a <b>Centered Eye-Line</b> composition.</p>
<ul>
<li><b>The Light:</b> move to a large window (<b>Natural Soft Light</b>) or place a piece of white tissue paper/napkin over the phone flashlight to <b>diffuse</b> it. Position the light directly in front of the model's face (<b>Front Lighting</b>).</li>
<li><b>The Framing:</b> center the model horizontally in the middle column, but align their eyes perfectly along the <b>top horizontal gridline</b>.</li>
<li><b>The Shot:</b> ensure there are no harsh shadows under the nose or chin, and look for large, soft catchlights in their pupils. Take the photo.</li>
</ul>
</div>
<div class="tip"><b>Memory trick (mood table):</b> "<b>B</b>right is <b>B</b>ouncy (happy, energetic), <b>S</b>oft is <b>S</b>erene (calm, natural), <b>D</b>im is <b>D</b>eep (serious, emotional), <b>Back</b> is <b>Bold art</b> (dramatic, artistic), <b>Color</b> is <b>Cool & creative</b> (creative, modern)."</div>
<div class="tip"><b>Memory trick (exposure):</b> <b>I-A-S</b> = <b>I</b>SO, <b>A</b>perture, <b>S</b>hutter speed. "<b>I A</b>lways <b>S</b>hoot."</div>
<div class="trap"><b>Exam trap:</b> Soft light → <b>calm, natural</b>; Dim light → <b>serious, emotional</b>. Don't swap them. Noir = hard + side; Glow = soft + front.</div>
`},

visarts: {
  must: [
    "Reading Visual Arts = the process of observing, analyzing, interpreting, and understanding visual images and artworks.",
    "Just as we read words in a book, we can \"read\" images to understand messages, emotions, ideas, and values.",
    "Visual Arts communicate through: Lines, Shapes, Colors, Texture, Space, Composition, Symbols, Visual elements.",
    "Why study: Virtual (visual) literacy helps us understand media messages, appreciate artistic expression, recognize persuasive techniques, develop critical thinking skills, interpret cultural and social meanings.",
    "Everyday examples: Social media posts, Advertisements, Website designs, Logos, Movies, Paintings, Photography, Infographics."
  ],
  html: `
<h4>Lesson objectives</h4>
<p>At the end of this lesson, students should be able to:</p>
<ol>
<li>Explain the concept of visual communication.</li>
<li>Analyze and interpret images critically.</li>
<li>Identify symbols and symbolic meanings in artworks and media.</li>
<li>Understand how context influences the meaning of visual images.</li>
<li>Apply visual analysis techniques to artworks, advertisements, websites, films, and social media content.</li>
<li>Evaluate the effectiveness of visual communication in various forms of media.</li>
</ol>

<h4>I. Introduction to Reading Visual Arts</h4>
<p class="def"><b class="k">Reading Visual Arts</b> is the process of <b>observing, analyzing, interpreting, and understanding</b> visual images and artworks.</p>
<p>Just as we read words in a book, we can "read" images to understand the <b>messages, emotions, ideas, and values</b> they communicate.</p>
<p>Visual Arts communicate through:</p>
<ul>
<li>Lines</li><li>Shapes</li><li>Colors</li><li>Texture</li>
<li>Space</li><li>Composition</li><li>Symbols</li><li>Visual elements</li>
</ul>

<h4>Why Study Visual Arts?</h4>
<p><b class="k">Virtual literacy</b> (visual literacy) helps us:</p>
<ul>
<li>Understand media messages</li>
<li>Appreciate artistic expression</li>
<li>Recognize <b class="k">persuasive techniques</b></li>
<li>Develop <b class="k">critical thinking</b> skills</li>
<li>Interpret cultural and social meanings</li>
</ul>
<h4>Everyday Examples of Visual Arts</h4>
<ul>
<li>Social Media posts</li><li>Advertisements</li><li>Website designs</li><li>Logos</li>
<li>Movies</li><li>Paintings</li><li>Photography</li><li>Infographics</li>
</ul>
<div class="tip"><b>Memory trick:</b> Reading Visual Arts = <b>O-A-I-U</b>: <b>O</b>bserve, <b>A</b>nalyze, <b>I</b>nterpret, <b>U</b>nderstand. "<b>O</b>h, <b>A</b>rt <b>I</b>s <b>U</b>s."</div>
<div class="tip"><b>Memory trick (communicate through):</b> "<b>L</b>ittle <b>S</b>tars <b>C</b>an <b>T</b>winkle; <b>S</b>pace <b>C</b>reates <b>S</b>hining <b>V</b>isions" = Lines, Shapes, Colors, Texture, Space, Composition, Symbols, Visual elements.</div>
<div class="trap"><b>Note on wording:</b> the slide writes "<b>Virtual literacy</b>". It refers to visual literacy, the skill of reading images. If asked, answer with the slide's term.</div>
`},

viscom: {
  must: [
    "Visual communication = the use of visual elements to convey information, ideas, emotions, or messages; transmitting messages through images and visual representations rather than words alone.",
    "4 Components: 1) Images, 2) Colors, 3) Typography, 4) Layout and Composition.",
    "Images = photographs, illustrations, paintings, and digital graphics. Colors communicate emotions and meanings.",
    "Red: passion, love, energy, power, danger/urgency. Blue: trust, calm, peace, security, stability. Green: nature, growth, health, harmony, wealth/money.",
    "Yellow: happiness, optimism, cheerfulness, caution/alerts. Orange: enthusiasm, warmth, youthfulness, creativity. Purple: royalty, luxury, mystery, spirituality.",
    "Pink: love, romance, compassion, playfulness. Black: power, elegance, sophistication, mystery. White: purity, simplicity, cleanliness, minimalism. Brown: stability, security, earthy/natural. Gray: neutrality, balance, formality, calm compromise.",
    "Examples: Traffic Signs (stop sign = \"Stop your vehicle.\"), Social Media Emojis (communicate emotion instantly), Website Design (environmental org: green, nature photos, leaf icons → values sustainability)."
  ],
  html: `
<h4>II. Visual Communication</h4>
<p class="def"><b class="k">Visual communication</b> is the use of visual elements to convey <b>information, ideas, emotions, or messages</b>. It is the practice of transmitting messages through images and visual representations rather than <b class="k">words alone</b>.</p>

<h4>Components of Visual Communication</h4>
<ol>
<li><b class="k">Images</b>: photographs, illustrations, paintings, and digital graphics.</li>
<li><b class="k">Colors</b>: colors communicate emotions and meanings.</li>
<li><b class="k">Typography</b>: the style and appearance of text.</li>
<li><b class="k">Layout and Composition</b>: the arrangement of elements in a visual design.</li>
</ol>

<h4>2. Colors: color meanings</h4>
<p>Colors convey distinct psychological, emotional, and cultural meanings:</p>
<table class="tbl colors"><thead><tr><th>Color</th><th>Meaning</th></tr></thead><tbody>
<tr><td><i class="sw" style="background:#d62828"></i>Red</td><td>Passion, love, energy, power, and danger or urgency</td></tr>
<tr><td><i class="sw" style="background:#1d4ed8"></i>Blue</td><td>Trust, calm, peace, security, and stability</td></tr>
<tr><td><i class="sw" style="background:#2e8b57"></i>Green</td><td>Nature, growth, health, harmony, and wealth or money</td></tr>
<tr><td><i class="sw" style="background:#f4d35e"></i>Yellow</td><td>Happiness, optimism, cheerfulness, and caution or alerts</td></tr>
<tr><td><i class="sw" style="background:#f08c00"></i>Orange</td><td>Enthusiasm, warmth, youthfulness, and creativity</td></tr>
<tr><td><i class="sw" style="background:#7b2cbf"></i>Purple</td><td>Royalty, luxury, mystery, and spirituality</td></tr>
<tr><td><i class="sw" style="background:#f78fb3"></i>Pink</td><td>Love, romance, compassion, and playfulness</td></tr>
<tr><td><i class="sw" style="background:#111"></i>Black</td><td>Power, elegance, sophistication, and mystery</td></tr>
<tr><td><i class="sw" style="background:#fff"></i>White</td><td>Purity, simplicity, cleanliness, and minimalism</td></tr>
<tr><td><i class="sw" style="background:#8b5a2b"></i>Brown</td><td>Stability, security, and an earthy or natural feel</td></tr>
<tr><td><i class="sw" style="background:#8d99ae"></i>Gray</td><td>Neutrality, balance, formality, and calm compromise</td></tr>
</tbody></table>

<h4>Examples of Visual Communication</h4>
<div class="tech">
<h5>Example 1: Traffic Signs</h5>
<p>A <b>stop sign</b> communicates a message without using a complete sentence. Visual message: "Stop your vehicle."</p>
</div>
<div class="tech">
<h5>Example 2: Social Media Emojis</h5>
<p>😊 = Happiness, ❤️ = Love, 👍 = Approval, 🔥 = Excitement. Visual symbols communicate emotion <b>instantly</b>.</p>
</div>
<div class="tech">
<h5>Example 3: Website Design</h5>
<p>An environmental organization's website often contains green colors, nature photographs, and leaf icons. Message: the organization values <b>sustainability and environmental protection</b>.</p>
</div>
<div class="tip"><b>Memory trick (4 components):</b> <b>I-C-T-L</b>: "<b>I C</b>an <b>T</b>ell <b>L</b>ooks" = Images, Colors, Typography, Layout &amp; Composition.</div>
<div class="tip"><b>Memory trick (colors that share meanings):</b> <b>Mystery</b> = Purple and Black. <b>Love</b> = Red and Pink. <b>Power</b> = Red and Black. <b>Stability/Security</b> = Blue and Brown. <b>Calm</b> = Blue (and Gray's "calm compromise").</div>
<div class="trap"><b>Exam trap:</b> Yellow means happiness but <b>also caution or alerts</b>. Green includes <b>wealth or money</b>. White = purity (in this lesson's color list).</div>
`},

typo: {
  must: [
    "Typography = the style and appearance of text. A luxury brand may use elegant serif fonts to communicate sophistication.",
    "Serif (Times New Roman, Garamond): tradition, authority, reliability, academic/legal formality.",
    "Sans-Serif (Helvetica, Arial, Inter): modernity, cleanliness, neutrality, progress, directness.",
    "Slab Serif (Rockwell, Courier): boldness, strength, industrial weight, confidence. Script/Handwritten (Pacifico, Brush Script): elegance, romance, creativity, personal touch, informality. Display/Decorative (Impact, Stencil): loud personality, drama, thematic identity, immediate impact.",
    "Weight & Scale, Tracking & Kerning, Case make typography convey more meaning.",
    "Layout and Composition = arrangement of elements in a visual design (campaign poster puts candidate at the center to emphasize importance).",
    "Core principles: Hierarchy, Proximity, Contrast, White Space (Negative Space), Alignment, Balance (symmetrical vs asymmetrical).",
    "Layouts: Calm/Trustworthy (banks, wellness, museums), Urgent/Action-Driven (sales, breaking news, promos), Storytelling/Narrative (magazines, long-form articles, posters)."
  ],
  html: `
<h4>3. Typography</h4>
<p class="def"><b class="k">Typography</b> is the style and appearance of text. A <b>luxury brand</b> may use elegant <b class="k">serif</b> fonts to communicate <b>sophistication</b>.</p>
<h5>Typeface Categories and Their Meanings</h5>
<table class="tbl"><thead><tr><th>Category (e.g.)</th><th>Meaning</th><th>Best used for</th></tr></thead><tbody>
<tr><td><b class="k">Serif</b> (Times New Roman, Garamond)</td><td>Tradition, authority, reliability, and academic or legal formality</td><td>News publications, historical books, luxury heritage brands, financial institutions</td></tr>
<tr><td><b class="k">Sans-Serif</b> (Helvetica, Arial, Inter)</td><td>Modernity, cleanliness, neutrality, progress, and directness</td><td>Technology companies, user interfaces, corporate websites, minimalist design</td></tr>
<tr><td><b class="k">Slab Serif</b> (Rockwell, Courier)</td><td>Boldness, strength, industrial weight, and confidence</td><td>Posters, automotive brands, sports branding, strong headlines</td></tr>
<tr><td><b class="k">Script / Handwritten</b> (Pacifico, Brush Script)</td><td>Elegance, romance, creativity, personal touch, or informality</td><td>Wedding invitations, upscale restaurants, greeting cards, artisanal brands</td></tr>
<tr><td><b class="k">Display / Decorative</b> (Impact, Stencil)</td><td>Loud personality, drama, thematic identity, and immediate impact</td><td>Movie titles, event posters, short-burst headlines (avoid for long body text)</td></tr>
</tbody></table>
<h5>How to Make Typography Convey More Meaning</h5>
<ul>
<li><b class="k">Weight and Scale</b>: thick, heavy-set (bold) weights feel loud, powerful, or urgent; thin, light-set weights feel fragile, delicate, or high-end.</li>
<li><b class="k">Tracking and Kerning</b>: spreading letters far apart (<i>wide tracking</i>) creates a sense of luxury, emptiness, or spaciousness; squeezing letters tightly together (<i>tight tracking</i>) can create tension, urgency, or density.</li>
<li><b class="k">Case</b>: ALL CAPS projects shouting, authority, or monumental scale, while lowercase can feel approachable, quiet, or modern.</li>
</ul>

<h4>4. Layout and Composition</h4>
<p class="def"><b class="k">Layout and Composition</b>: the arrangement of elements in a visual design. A <b>political campaign poster</b> places the candidate at the <b>center</b> to emphasize importance.</p>
<h5>Core Principles That Convey Meaning</h5>
<ul>
<li><b class="k">Hierarchy</b>: tells the viewer where to look first, second, and last. Making an element larger, bolder, or brighter commands immediate attention and signals importance.</li>
<li><b class="k">Proximity</b>: groups related elements closer together to show a connection. Separating unrelated elements signals that they belong to a different idea or category.</li>
<li><b class="k">Contrast</b>: uses opposites (dark versus light, massive versus tiny, sharp versus soft) to create tension, highlight a focal point, or express conflict/urgency.</li>
<li><b class="k">White Space</b> (<b class="k">Negative Space</b>): uses open or empty areas around and between elements. Generous white space conveys calm, luxury, and clarity; tight or crowded space conveys chaos, urgency, or overwhelm.</li>
<li><b class="k">Alignment</b>: anchors elements to an invisible grid or line to create order and stability. Breaking away from strict alignment creates disruption, energy, or unease.</li>
<li><b class="k">Balance</b>: distributes visual weight. <b>Symmetrical balance</b> communicates stability, formality, and tradition; <b>asymmetrical balance</b> communicates dynamism, modernity, and movement.</li>
</ul>
<h5>Examples of Meaning Through Layout</h5>
<table class="tbl"><thead><tr><th>Layout</th><th>Composition</th><th>Meaning</th></tr></thead><tbody>
<tr><td><b>The Calm / Trustworthy Layout</b></td><td>Symmetrical alignment, generous white space, consistent typography, and open breathing room</td><td>Reliability, safety, high-end polish (often used by banks, wellness brands, or museums)</td></tr>
<tr><td><b>The Urgent / Action-Driven Layout</b></td><td>High-contrast colors (like red or yellow), large focal scale, asymmetric placement, and a tight path leading straight to a button or core statement</td><td>Energy, immediate importance, call to action (often used in sales, breaking news, or event promos)</td></tr>
<tr><td><b>The Storytelling / Narrative Layout</b></td><td>Asymmetric or rule-of-thirds placement with a clear visual flow (e.g., top-left to bottom-right trajectory) that forces the eye to track a sequence of events or details</td><td>Progression, journey, or discovery (often used in editorial magazines, long-form web articles, or posters)</td></tr>
</tbody></table>
<div class="tip"><b>Memory trick (typefaces):</b> <b>Serif</b> = <b>S</b>erious &amp; traditional (newspapers, banks). <b>Sans</b> = <b>S</b>leek &amp; modern (tech, apps). <b>Slab</b> = <b>S</b>trong &amp; bold (sports, cars). <b>Script</b> = <b>S</b>weet &amp; romantic (weddings). <b>Display</b> = <b>D</b>rama (movie titles).</div>
<div class="tip"><b>Memory trick (layout principles):</b> "<b>H</b>appy <b>P</b>andas <b>C</b>an <b>W</b>ear <b>A</b>ll <b>B</b>lack" = Hierarchy, Proximity, Contrast, White space, Alignment, Balance.</div>
<div class="trap"><b>Exam traps:</b> <b>Symmetrical</b> balance = stability, formality, tradition; <b>asymmetrical</b> = dynamism, modernity, movement. <b>Wide</b> tracking = luxury/spaciousness; <b>tight</b> tracking = tension/urgency. Courier is a <b>slab serif</b> example in the slides.</div>
`},

levels: {
  must: [
    "Reading an image = observing and interpreting visual information.",
    "A viewer asks: 1) What do I see? 2) What is happening? 3) What emotions are present? 4) What message is being communicated?",
    "4 Levels: 1) Description: describe what is visible; 2) Analysis: examine artistic elements; 3) Interpretation: determine meaning; 4) Judgment: evaluate effectiveness.",
    "Description = objective observations (Subject Matter, Setting, Objects and Details, Text/Signs).",
    "Analysis = how is it made? (Composition, Lighting and Color, Lines and Shapes, Perspective and Angle).",
    "Interpretation = what does it mean? (Narrative, Mood and Emotion, Symbolism, Context).",
    "Judgment = how effective is it? (Communication, Artistic Value, Impact, Comparison).",
    "Migrant Mother: photograph by Dorothea Lange, 1936, Nipomo, California, Resettlement Administration; Great Depression."
  ],
  html: `
<h4>III. Reading Images</h4>
<p class="def"><b>What does it mean to read an image?</b> Reading an image involves <b class="k">observing and interpreting</b> visual information.</p>
<p>A viewer asks:</p>
<ol>
<li>What do I see?</li><li>What is happening?</li><li>What emotions are present?</li><li>What message is being communicated?</li>
</ol>

<h4>4 Levels of Reading Images</h4>
<ol class="levels">
<li><b class="k">Description</b>: describe what is visible</li>
<li><b class="k">Analysis</b>: examine artistic elements</li>
<li><b class="k">Interpretation</b>: determine meaning</li>
<li><b class="k">Judgment</b>: evaluate effectiveness</li>
</ol>

<div class="tech">
<h5>Level 1: Description (What is visible?)</h5>
<p>At this first level, you focus entirely on <b class="k">objective observations</b>. Imagine describing the image to someone who cannot see it. Avoid making assumptions or guessing the meaning.</p>
<ul>
<li><b>Subject Matter:</b> who or what is the main focus? (e.g., a person, an object, a landscape, abstract shapes).</li>
<li><b>Setting:</b> where is the scene taking place? Note any identifiable locations, weather, or time periods.</li>
<li><b>Objects and Details:</b> list the specific items, clothing, props, or background elements present.</li>
<li><b>Text/Signs:</b> identify any words, logos, or symbols written directly on the image.</li>
</ul>
<p class="ex">Example photograph: a woman is holding a plant while standing beside a polluted river. Questions: Who is in the image? What objects are shown? What actions are occurring? Observation: Woman, Plant, Dirty river.</p>
</div>
<div class="tech">
<h5>Level 2: Analysis (How is it made?)</h5>
<p>This level moves from <i>what</i> is in the image to <i>how</i> the creator constructed it. You examine the formal artistic choices and design elements used to guide your eyes.</p>
<ul>
<li><b>Composition:</b> how are the elements arranged? Look for focal points, rule of thirds, symmetry, or framing.</li>
<li><b>Lighting and Color:</b> is the lighting harsh, soft, natural, or dramatic? Is the color palette warm, cool, vibrant, monochromatic, or high-contrast?</li>
<li><b>Lines and Shapes:</b> are the lines sharp and geometric, or soft and organic? Do they lead your eye toward a specific spot?</li>
<li><b>Perspective and Angle:</b> is the image shot from a high angle (looking down), low angle (looking up), eye-level, or extreme close-up?</li>
</ul>
<p>Consider: colors, composition, lighting, perspective.</p>
<p class="ex">Example: the plant is bright green while the environment is gray. Interpretation: the artist purposely emphasizes hope within environmental destruction.</p>
</div>
<div class="tech">
<h5>Level 3: Interpretation (What does it mean?)</h5>
<p>Here, you combine your observations from Levels 1 and 2 to figure out the deeper message, mood, or story behind the image.</p>
<ul>
<li><b>Narrative:</b> what is happening in this story? What happened right before or right after this moment?</li>
<li><b>Mood and Emotion:</b> what feelings does the image evoke? (e.g., isolation, joy, tension, nostalgia).</li>
<li><b>Symbolism:</b> do any objects or colors stand for larger concepts? (e.g., a vulture symbolizing death; a red dress symbolizing power or danger).</li>
<li><b>Context:</b> how does the historical, cultural, or social background of when it was made influence its meaning?</li>
</ul>
<p class="ex">Question: "What does the image mean?" Interpretation: the image promotes environmental conservation.</p>
</div>
<div class="tech">
<h5>Level 4: Judgment (How effective is it?)</h5>
<p>The final level is your <b class="k">critical evaluation</b>. Instead of just saying "I like it" or "I don't like it," you judge how successfully the image communicates its intended message.</p>
<ul>
<li><b>Communication:</b> did the creator successfully convey their message, story, or emotion to the viewer?</li>
<li><b>Artistic Value:</b> are the technical and artistic choices (from Level 2) high-quality and well-executed?</li>
<li><b>Impact:</b> does the image leave a lasting impression, provoke thought, or inspire action?</li>
<li><b>Comparison:</b> how does this image compare to similar works in its genre or style?</li>
</ul>
<p class="ex">Question: "Does the image successfully communicate its message?" Possible answer: Yes, because the contrast between green and gray effectively highlights the importance of protecting nature.</p>
</div>

<h4>Worked Example: "Migrant Mother"</h4>
<p><b class="k">Migrant Mother</b> is a photograph taken in <b class="k">1936</b> in <b>Nipomo, California</b>, by American photographer <b class="k">Dorothea Lange</b> during her time with the <b>Resettlement Administration</b>.</p>
<ol>
<li><b>Description:</b> a middle-aged woman sits in the center of the frame, looking slightly off-camera with a worried expression, hand raised to her chin. Two young children lean against her shoulders, faces hidden; an infant sits wrapped in a blanket in her lap. They appear to be inside a makeshift, open-air tent made of canvas or burlap. Clothing looks worn, soiled, and tattered; the mother's face shows deep lines.</li>
<li><b>Analysis:</b> tight, vertical <b>close-up framing</b>; the mother is the central focal point, framed symmetrically by her two children, creating a pyramid-like structure. It is a <b>black-and-white</b> photograph; lighting is natural but directional, highlighting texture. Shot at <b>eye-level</b>, creating an immediate, equal connection between subject and viewer.</li>
<li><b>Interpretation:</b> a story of extreme hardship, poverty, and survival; deep anxiety and exhaustion, yet a resilient posture. The children hiding their faces become universal symbols of suffering childhood; the mother represents a universal figure of maternal protection. Context: taken during the <b class="k">Great Depression</b> in California; migrant agricultural workers lost everything due to economic collapse and the <b>Dust Bowl</b>.</li>
<li><b>Judgment:</b> highly effective. By cropping out the clutter of the migrant camp and focusing on the family's emotional reality, Lange created a masterpiece of <b>documentary photography</b>. Impact: it humanized the tragedy of the Great Depression, prompting the government to send emergency food aid to the camp. A timeless icon of human resilience and suffering.</li>
</ol>
<p><b>Activity:</b> Given the image (a marble sculpture of a mother holding her dead son, Michelangelo's Pietà), describe, analyze, interpret and judge.</p>
<div class="tip"><b>Memory trick:</b> <b>D-A-I-J</b>: "<b>D</b>o <b>A</b>rtists <b>I</b>gnore <b>J</b>udges?" = Description → Analysis → Interpretation → Judgment. The questions climb: <b>What</b> is visible? → <b>How</b> is it made? → <b>What</b> does it mean? → <b>How effective</b> is it?</div>
<div class="trap"><b>Exam traps:</b> Description = <b>objective</b> only (no guessing meaning). Symbolism and Context are part of <b>Interpretation</b> (Level 3). Composition, lighting, lines, perspective are <b>Analysis</b> (Level 2). Judgment is not "I like it"; it evaluates <b>effectiveness</b>.</div>
`},

elements: {
  must: [
    "Elements Used in Reading Images: 1) Color, 2) Perspective, 3) Lighting, 4) Composition.",
    "Color creates emotional effects. Movie poster: Bright → happiness, fun; Dark → suspense, mystery.",
    "Perspective = the angle from which viewers see the subject.",
    "High-Angle View = looking down on an object → weakness, vulnerability (homeless person photographed from above may appear powerless).",
    "Low-Angle View = looking up at a subject → strength, authority (superhero posters).",
    "Lighting affects mood: Bright → happiness, safety; Dark → fear, mystery.",
    "Composition = the arrangement of visual elements. The subject positioned in the center typically becomes the focal point."
  ],
  html: `
<h4>Elements Used in Reading Images</h4>
<div class="tech">
<h5>1. Color</h5>
<p><b class="k">Color</b> creates <b>emotional effects</b>.</p>
<p class="ex">Example, movie poster: <b>Bright</b> → happiness, fun. <b>Dark</b> → suspense, mystery.</p>
</div>
<div class="tech">
<h5>2. Perspective</h5>
<p><b class="k">Perspective</b>: the angle from which viewers see the subject.</p>
<ul>
<li><b class="k">High-Angle View</b>: looking <b>down</b> on an object → <b>weakness, vulnerability</b>. Example: a homeless person photographed from above may appear powerless.</li>
<li><b class="k">Low-Angle View</b>: looking <b>up</b> at a subject → <b>strength, authority</b>. Example: superhero posters often use low-angle perspectives.</li>
</ul>
</div>
<div class="tech">
<h5>3. Lighting</h5>
<p><b class="k">Lighting</b> affects <b>mood</b>. <b>Bright</b> → happiness, safety. <b>Dark</b> → fear, mystery.</p>
</div>
<div class="tech">
<h5>4. Composition</h5>
<p><b class="k">Composition</b> is the arrangement of visual elements.</p>
<p class="ex">Example: the subject positioned in the <b>center</b> typically becomes the <b class="k">focal point</b>.</p>
</div>
<table class="tbl"><thead><tr><th>Element</th><th>Bright / Up</th><th>Dark / Down</th></tr></thead><tbody>
<tr><td>Color (movie poster)</td><td>Bright: happiness, fun</td><td>Dark: suspense, mystery</td></tr>
<tr><td>Lighting</td><td>Bright: happiness, safety</td><td>Dark: fear, mystery</td></tr>
<tr><td>Perspective</td><td>Low angle (looking up): strength, authority</td><td>High angle (looking down): weakness, vulnerability</td></tr>
</tbody></table>
<div class="tip"><b>Memory trick:</b> <b>C-P-L-C</b>: "<b>C</b>ool <b>P</b>eople <b>L</b>ove <b>C</b>ameras" = Color, Perspective, Lighting, Composition.</div>
<div class="tip"><b>Memory trick (angles):</b> The camera looks <b>DOWN</b> on you → you look <b>small</b> (weak). The camera looks <b>UP</b> at you → you look <b>tall</b> (strong, like a superhero).</div>
<div class="trap"><b>Exam trap:</b> Don't mix them up: <b>Color</b> bright = happiness, <b>fun</b>; <b>Lighting</b> bright = happiness, <b>safety</b>. Color dark = <b>suspense</b>, mystery; Lighting dark = <b>fear</b>, mystery.</div>
`},

symbol: {
  must: [
    "Symbolism = use of objects, colors, signs, people, or images to represent deeper meanings. A symbol stands for or suggests something beyond its literal meaning.",
    "Why artists use symbolism: 1) Express complex idea, 2) Communicate emotions, 3) Represent cultural beliefs, 4) Add deeper meaning.",
    "Complex idea: river/flowing water (passage of time, journey of life), maze (search for truth, self-discovery, navigating choices), broken clock (lost opportunity, artificial human-measured time).",
    "Emotions: wilting rose (grief, heartbreak, fading love), storm (turmoil, anger, anxiety, impending conflict), fire (passion and desire, destructive rage, chaos).",
    "Cultural beliefs: Lotus (purity, spiritual awakening, rebirth), Sampaguita (purity, simplicity, humility, honor), Yin-yang (dualism, balance, harmony of opposing forces).",
    "Deeper meaning: mirror (self-reflection, truth vs. illusion, dual identities), green light (unattainable dreams, hope, desire for the past), cage/birdcage (confinement, societal expectations, trapped spirit).",
    "Common symbols: Heart = love, Dove = peace, Rose = beauty or love, Skull = death or danger, Tree = growth and life, Light bulb = idea, Clock = time, Broken chain = freedom, Road = journey through life.",
    "Sunflowers (Van Gogh): life, joy, energy, nature. Guernica (Picasso): war, suffering, human tragedy. Ad: eagle = freedom, mountains = challenge, sunrise = new beginning."
  ],
  html: `
<h4>IV. Symbolism</h4>
<p class="def"><b class="k">Symbolism</b> is the use of objects, colors, signs, people, or images to represent <b>deeper meanings</b>. A <b class="k">symbol</b> is something that stands for or suggests something <b>beyond its literal meaning</b>.</p>
<h5>Why do artists use symbolism?</h5>
<ol>
<li>Express complex idea</li><li>Communicate emotions</li><li>Represent cultural beliefs</li><li>Add deeper meaning</li>
</ol>
<h5>Examples</h5>
<table class="tbl"><thead><tr><th>Purpose</th><th>Symbol</th><th>Meaning</th></tr></thead><tbody>
<tr><td rowspan="3">1. Express complex idea</td><td>A river or flowing water</td><td>Passage of time, journey of life</td></tr>
<tr><td>A maze</td><td>Complex human search for truth, self-discovery, navigating choices</td></tr>
<tr><td>A broken clock</td><td>Lost opportunity, artificial nature of human-measured time</td></tr>
<tr><td rowspan="3">2. Communicate emotions</td><td>A wilting rose</td><td>Grief, heartbreak, fading love</td></tr>
<tr><td>A storm</td><td>Turmoil, anger, anxiety, or impending conflict</td></tr>
<tr><td>A fire</td><td>Intense passion and desire, destructive rage, chaos</td></tr>
<tr><td rowspan="3">3. Represent cultural beliefs</td><td>The Lotus Flower</td><td>Purity, spiritual awakening, and rebirth</td></tr>
<tr><td>The Sampaguita</td><td>Purity, simplicity, humility, and honor</td></tr>
<tr><td>The Yin-yang</td><td>Dualism, balance, and the harmony of opposing forces</td></tr>
<tr><td rowspan="3">4. Add deeper meaning</td><td>A mirror</td><td>Self-reflection, truth vs. illusion, or dual identities</td></tr>
<tr><td>The green light</td><td>Unattainable dreams, hope, and the desire for the past</td></tr>
<tr><td>A cage or birdcage</td><td>Confinement, societal expectations, or trapped spirit</td></tr>
</tbody></table>

<h5>Common Symbols and Meanings</h5>
<table class="tbl"><thead><tr><th>Symbol</th><th>Meaning</th></tr></thead><tbody>
<tr><td>Heart</td><td>Love</td></tr><tr><td>Dove</td><td>Peace</td></tr><tr><td>Rose</td><td>Beauty or love</td></tr>
<tr><td>Skull</td><td>Death or danger</td></tr><tr><td>Tree</td><td>Growth and life</td></tr><tr><td>Light bulb</td><td>Idea</td></tr>
<tr><td>Clock</td><td>Time</td></tr><tr><td>Broken chain</td><td>Freedom</td></tr><tr><td>Road</td><td>Journey through life</td></tr>
</tbody></table>

<h5>Symbolism in Art: literal vs symbolic meaning</h5>
<table class="tbl"><thead><tr><th>Example</th><th>Literal meaning</th><th>Symbolic meaning</th></tr></thead><tbody>
<tr><td>1. Tree</td><td>A plant</td><td>Growth, life, development</td></tr>
<tr><td>2. Water</td><td>Liquid</td><td>Purity, change, rebirth</td></tr>
<tr><td>3. Butterfly</td><td>An insect</td><td>Transformation, hope, personal growth</td></tr>
</tbody></table>

<h5>Symbolism in Famous Artworks</h5>
<ul>
<li><b>Vincent van Gogh's "<span class="k">Sunflowers</span>"</b>: the flowers symbolize life, joy, energy, and nature.</li>
<li><b>Pablo Picasso's "<span class="k">Guernica</span>"</b>: symbols include broken forms, crying figures, and animals. These symbolize war, suffering, and human tragedy.</li>
</ul>
<h5>Symbolism in Advertising</h5>
<p>A sports advertisement shows an eagle, mountains, and a sunrise. Symbolic meanings: <b>Eagle: Freedom</b>; <b>Mountains: Challenge</b>; <b>Sunrise: New beginning</b>. Message: the product helps consumers reach their goals.</p>
<h5>Symbolism in Technology</h5>
<p>Examples of universal icons: 🏠 Home, 🔍 Search, 🛒 Shopping, ⚙️ Settings, 📧 Email.</p>
<div class="tip"><b>Memory trick (why symbolism):</b> <b>E-C-R-A</b>: "<b>E</b>very <b>C</b>reative <b>R</b>eveals <b>A</b>rt" = Express complex idea, Communicate emotions, Represent cultural beliefs, Add deeper meaning.</div>
<div class="tip"><b>Memory trick (sets of three):</b> Complex idea = <b>R-M-C</b> (River, Maze, Clock). Emotions = <b>R-S-F</b> (Rose wilting, Storm, Fire). Culture = <b>L-S-Y</b> (Lotus, Sampaguita, Yin-yang). Deeper = <b>M-G-C</b> (Mirror, Green light, Cage).</div>
<div class="trap"><b>Exam traps:</b> Lotus AND Sampaguita both mean <b>purity</b>; Lotus adds spiritual awakening and rebirth, Sampaguita adds simplicity, humility, honor. A <b>wilting</b> rose = grief; a plain rose = beauty or love. A <b>broken</b> clock = lost opportunity; a plain clock = time. A <b>broken chain</b> = freedom. Water (symbolism in art) = purity, change, rebirth.</div>
`},

context: {
  must: [
    "Meaning = the interpretation given to an image. Different viewers may understand the same image differently.",
    "Context = the situation, environment, culture, history, and purpose surrounding an image. Context influences interpretation.",
    "Types of context: 1) Cultural, 2) Historical, 3) Social, 4) Geographic.",
    "Cultural: white = weddings, purity (Western) vs mourning, funeral ceremonies (some Asian contexts). Same color, different meaning.",
    "Historical: face mask before COVID-19 = medical use; during COVID-19 = public health protection, pandemic awareness.",
    "Social: raised fist = protest, resistance, empowerment, solidarity. Geographic: umbrella = protection from rain (rainy country) or from sunlight (sunny country).",
    "Summary: Context (Background) + Symbolism (Visual/Textual clues) = Deeper Meaning.",
    "Context: understanding When and Where. Symbolism: decoding the Hidden Language. Meaning: synthesizing the Big Picture."
  ],
  html: `
<h4>V. Meaning and Context</h4>
<p class="def"><b>What is Meaning?</b> <b class="k">Meaning</b> refers to the <b>interpretation</b> given to an image. Different viewers may understand the same image differently.</p>
<p class="def"><b>What is Context?</b> <b class="k">Context</b> is the <b>situation, environment, culture, history, and purpose</b> surrounding an image. Context influences interpretation.</p>

<h4>Types of Context</h4>
<div class="tech">
<h5>1. <span class="k">Cultural Context</span></h5>
<p>Culture affects how people understand symbols.</p>
<p class="ex">Example, white color. Western context: weddings, purity. Some Asian contexts: mourning, funeral ceremonies. Same color. Different meaning.</p>
</div>
<div class="tech">
<h5>2. <span class="k">Historical Context</span></h5>
<p>Time period influences meaning.</p>
<p class="ex">Example, face mask. Before COVID-19: medical use. During COVID-19: public health protection, pandemic awareness.</p>
</div>
<div class="tech">
<h5>3. <span class="k">Social Context</span></h5>
<p>Social issues affect interpretation.</p>
<p class="ex">Example, raised fist symbol. Possible meanings: protest, resistance, empowerment, solidarity. Meaning depends on the social situation.</p>
</div>
<div class="tech">
<h5>4. <span class="k">Geographic Context</span></h5>
<p>Location influences meaning.</p>
<p class="ex">Example, an umbrella may symbolize: in a rainy country, protection from rain; in a sunny country, protection from sunlight.</p>
</div>

<h4>Summary</h4>
<p class="formula">Context (Background) + Symbolism (Visual/Textual clues) = <b class="k">Deeper Meaning</b></p>
<p>We study symbolism, context, and meaning (whether in art, literature, history, or daily communication) because human culture relies on layers of <b>implicit information</b>. Without these tools, we only see the <b>surface level</b> of what is being expressed.</p>
<ul>
<li><b>Context: Understanding <span class="k">When and Where</span></b> (prevents misinterpretation, reveals motivation).</li>
<li><b>Symbolism: Decoding the <span class="k">Hidden Language</span></b> (bypasses literal limitations, creates universal connections, encourages active engagement).</li>
<li><b>Meaning: Synthesizing the <span class="k">Big Picture</span></b> (connects the past to the present, develops critical thinking, builds empathy).</li>
</ul>
<h4>Activity (Considered as a Quiz)</h4>
<p>Given the following objects, select at least 4 and provide your own symbolic meaning and its context: a candle, an empty chair, a red rose, a prison cell, a key, a computer, a worn notebook, a ring, a jacket, a phone, a picture frame, a Christmas tree, an eagle, or any of your choice.</p>
<p class="ex">How to answer: name the object → give its symbolic meaning → state the context that gives it that meaning. Example: "A key symbolizes opportunity or freedom (social context: a graduate receiving the key to a new career)."</p>
<div class="tip"><b>Memory trick (types):</b> <b>C-H-S-G</b>: "<b>C</b>ats <b>H</b>ate <b>S</b>illy <b>G</b>ames" = Cultural, Historical, Social, Geographic. Match the example: <b>W</b>hite color = <b>W</b>orld cultures (Cultural); <b>Mask</b> = <b>COVID time</b> (Historical); <b>Fist</b> = <b>protest</b> (Social); <b>Umbrella</b> = <b>weather/place</b> (Geographic).</div>
<div class="tip"><b>Memory trick (summary):</b> Context = <b>When &amp; Where</b>; Symbolism = <b>Hidden Language</b>; Meaning = <b>Big Picture</b>. "<b>W</b>e <b>H</b>ear <b>B</b>ig" (When/Where, Hidden, Big).</div>
<div class="trap"><b>Exam trap:</b> Meaning is the <b>interpretation</b>; context is the <b>surrounding situation</b>. Context + Symbolism = <b>Deeper Meaning</b>. Note: on the slide this summary appears under the heading "IV. Symbolism".</div>
`}
};

/* Glossary / flashcard terms: term, definition, extra accepted spellings */
window.FACTS = [
  // intro
  ["intro","Digital art","Artistic works that are created, modified, presented, or distributed using digital technologies and computer systems."],
  ["intro","Traditional art","Art that uses physical media such as canvas, paint, charcoal, and clay."],
  ["intro","Physical media","Canvas, paint, charcoal, and clay: the materials used by traditional art."],
  ["intro","Graphic tablets","A digital art tool listed with computers, cameras, smartphones, AI, and specialized software.",["graphic tablet","graphics tablet","drawing tablet"]],
  ["intro","AI-Generated Art","An example of digital art produced with artificial intelligence.",["ai generated art","ai art"]],
  ["intro","3D Modeling","An example of digital art that builds three-dimensional models.",["3d modelling","three dimensional modeling"]],
  ["intro","Digital environments","Where today's artists may work entirely, using applications like Adobe Photoshop, Canva, Figma, Blender.",["digital environment"]],
  // photo
  ["photo","Digital photography","The process of capturing images using digital sensors rather than traditional photographic film; images are stored electronically and can be edited using software."],
  ["photo","Traditional photography","Photography that uses film, darkrooms, and chemical processing."],
  ["photo","Camera sensor","Component that captures light and converts it into digital information (e.g., CMOS, CCD).",["sensor"]],
  ["photo","CMOS and CCD","The two examples of camera sensors.",["cmos","ccd","cmos sensor","ccd sensor"]],
  ["photo","Resolution","The number of pixels in an image (e.g., 1920 × 1080 = 2,073,600 pixels)."],
  ["photo","JPEG","Joint Photographic Experts Group: small file size, lossy compression; ideal for digital photos, websites, social media images, email attachments.",["jpg","joint photographic experts group"]],
  ["photo","PNG","Portable Network Graphics: patent-free replacement for GIF; lossless compression; supports transparent backgrounds; ideal for graphics, logos, screenshots, web design.",["portable network graphics"]],
  ["photo","Lossy compression","Compression that reduces file size by removing some image data (used by JPEG).",["lossy"]],
  ["photo","Lossless compression","Compression where no image quality is lost when the file is saved (used by PNG).",["lossless"]],
  ["photo","GIF","The older image format that PNG was developed to replace."],
  // thirds
  ["thirds","Rule of Thirds","Principle of good photography that divides an image into nine sections; subjects should be placed near intersection points.",["rule of third"]],
  ["thirds","Power points","The four points where the rule-of-thirds lines intersect; also called points of interest.",["points of interest","power point"]],
  ["thirds","Eye Line Rule","The human eye naturally gravitates toward the upper-third line; place the subject's eyes along the top horizontal line.",["eyeline rule","eye-line rule"]],
  ["thirds","Dominant eye","The eye closest to the camera; align it on a top intersection point for a dynamic, off-center look."],
  ["thirds","Looking room","Rule: place an animal along the opposite vertical third line from where it looks, leaving negative space to \"look into\".",["looking space","looking room rule"]],
  ["thirds","Lead room","Breathing space in front of a walking or cycling subject so the action doesn't feel cut off by the frame's edge.",["lead space"]],
  ["thirds","Negative space","Open, empty space left in the direction a subject is looking or moving (also called white space in layout).",["white space"]],
  ["thirds","Grid overlay","Smartphone camera feature that displays the Rule of Thirds lines while taking photos.",["grid","gridlines","camera grid"]],
  // light
  ["light","Lighting","The use and control of light when taking a photograph; determines brightness, color, mood, texture, shape, and detail."],
  ["light","Photography (meaning)","Literally means \"drawing with light.\"",["drawing with light"]],
  ["light","Natural light","Light that comes from the sun (sunrise, daylight, sunset); free, realistic colors, good outdoors."],
  ["light","Artificial light","Light produced by man-made sources (flash, LED, studio lights, street lamps); better control, indoors or night, consistent."],
  ["light","Front lighting","Light positioned in front of the subject (Light → Subject → Camera); reduced shadows, good for identification photos.",["front light"]],
  ["light","Side lighting","Light from the side at a 90-degree angle; enhances texture, depth, dramatic shadows; also called split or hatchet lighting.",["side light","split lighting","hatchet lighting"]],
  ["light","Backlighting","Light source behind the subject (Camera → Subject → Light); produces silhouettes and highlights outlines.",["back lighting","backlight"]],
  ["light","Top lighting","Light from above; creates shadows below facial features; common during midday sunlight.",["top light"]],
  ["light","Catchlights","Bright reflections of light in the subject's pupils that add life to the eyes.",["catchlight"]],
  ["light","Silhouette","A crisp, dark shape of the subject produced when exposing for a bright background (backlighting).",["silhouettes"]],
  ["light","Rim lighting","The \"halo effect\" in backlighting: a glow that traces the subject's hair and shoulders.",["rim light","halo effect"]],
  ["light","Raccoon eyes","Top-lighting effect where the brow bone casts deep shadows into the eye sockets.",["raccoon eyes effect"]],
  ["light","Lens flare","Warm circles of light when light bleeds into the lens; adds a romantic, ethereal, or nostalgic mood.",["lens flares"]],
  ["light","Film noir","Moody, brooding, cinematic aesthetic created by side lighting.",["noir"]],
  // hours
  ["hours","Golden hour","Brief period shortly after sunrise or right before sunset when the sun is very low; soft, warm, diffused light.",["magic hour"]],
  ["hours","Magic hour","Another name for golden hour.",["golden hour"]],
  ["hours","Blue hour","Twilight window roughly 20 to 40 minutes after sunset (or just before sunrise), sun 4 to 6 degrees below the horizon; cool blues, indigos, violets."],
  ["hours","Warm-Cold Color Contrast","Blue hour effect: warm artificial lights (streetlamps, headlights) against the deep blue sky.",["warm cold color contrast"]],
  ["hours","Long exposures","Blue hour makes cameras use longer shutter speeds, turning traffic into light trails and water into mist.",["long exposure"]],
  // hardsoft
  ["hardsoft","Hard light","Light from a source physically small relative to the subject; razor-sharp shadow edges, high contrast."],
  ["hardsoft","Soft light","Light from a source physically large relative to the subject; smooth, gradual transitions that \"wrap\" the subject."],
  ["hardsoft","Penumbra","The transition zone between light and shadow; incredibly narrow in hard light.",["transition zone"]],
  ["hardsoft","Gobo","Object placed in front of a hard light source to cast a shadow pattern (window blinds, tropical leaves).",["gobo and shadow patterns","gobos"]],
  ["hardsoft","Roll-off","The highlight-to-shadow transition: abrupt with hard light, a smooth gray gradient with soft light.",["roll off","rolloff"]],
  ["hardsoft","Gray Zone","Soft light's broad gradient zone between the brightest highlight and the darkest shadow.",["grey zone","wide gray zone"]],
  // mood
  ["mood","Reflectors","Used to reflect light onto the subject to reduce harsh shadows.",["reflector"]],
  ["mood","ISO, Aperture, Shutter Speed","The camera settings used to control exposure.",["exposure settings"]],
  ["mood","Colored lighting","Lighting style that creates a creative, modern mood.",["colored light"]],
  // visarts
  ["visarts","Reading Visual Arts","The process of observing, analyzing, interpreting, and understanding visual images and artworks.",["reading visual art"]],
  ["visarts","Virtual literacy","(Visual literacy) Helps us understand media messages, appreciate artistic expression, recognize persuasive techniques, develop critical thinking, interpret cultural and social meanings.",["visual literacy"]],
  // viscom
  ["viscom","Visual communication","The use of visual elements to convey information, ideas, emotions, or messages; transmitting messages through images rather than words alone."],
  ["viscom","Images (component)","Photographs, illustrations, paintings, and digital graphics.",["images"]],
  ["viscom","Colors (component)","Component of visual communication that communicates emotions and meanings.",["colors","color"]],
  // typo
  ["typo","Typography","The style and appearance of text."],
  ["typo","Serif","Typeface (Times New Roman, Garamond) meaning tradition, authority, reliability, academic or legal formality.",["serif font","serif fonts"]],
  ["typo","Sans-Serif","Typeface (Helvetica, Arial, Inter) meaning modernity, cleanliness, neutrality, progress, directness.",["sans serif"]],
  ["typo","Slab Serif","Typeface (Rockwell, Courier) meaning boldness, strength, industrial weight, confidence.",["slab-serif"]],
  ["typo","Script / Handwritten","Typeface (Pacifico, Brush Script) meaning elegance, romance, creativity, personal touch, informality.",["script","handwritten"]],
  ["typo","Display / Decorative","Typeface (Impact, Stencil) meaning loud personality, drama, thematic identity, immediate impact.",["display","decorative"]],
  ["typo","Tracking and Kerning","Letter spacing: wide = luxury/spaciousness; tight = tension/urgency/density.",["tracking","kerning"]],
  ["typo","Layout and Composition","The arrangement of elements in a visual design.",["layout","composition"]],
  ["typo","Hierarchy","Layout principle that tells the viewer where to look first, second, and last."],
  ["typo","Proximity","Layout principle that groups related elements closer together to show a connection."],
  ["typo","Contrast","Layout principle using opposites (dark vs light, massive vs tiny) to create tension or a focal point."],
  ["typo","White Space","Open or empty areas around and between elements (Negative Space); generous = calm, luxury, clarity.",["negative space","whitespace"]],
  ["typo","Alignment","Layout principle that anchors elements to an invisible grid or line to create order and stability."],
  ["typo","Balance","Layout principle that distributes visual weight; symmetrical = stability, asymmetrical = dynamism.",["visual balance"]],
  // levels
  ["levels","Reading an image","Observing and interpreting visual information."],
  ["levels","Description","Level 1 of reading images: describe what is visible (objective observations)."],
  ["levels","Analysis","Level 2 of reading images: examine artistic elements (how is it made?)."],
  ["levels","Interpretation","Level 3 of reading images: determine meaning (what does it mean?)."],
  ["levels","Judgment","Level 4 of reading images: evaluate effectiveness (how effective is it?).",["judgement"]],
  ["levels","Migrant Mother","1936 photograph by Dorothea Lange in Nipomo, California, during the Great Depression."],
  ["levels","Dorothea Lange","American photographer of \"Migrant Mother\" (Resettlement Administration)."],
  // elements
  ["elements","Perspective","The angle from which viewers see the subject."],
  ["elements","High-Angle View","Looking down on an object; shows weakness, vulnerability.",["high angle","high angle view"]],
  ["elements","Low-Angle View","Looking up at a subject; shows strength, authority (superhero posters).",["low angle","low angle view"]],
  ["elements","Focal point","What the subject positioned in the center typically becomes.",["focal"]],
  // symbol
  ["symbol","Symbolism","The use of objects, colors, signs, people, or images to represent deeper meanings."],
  ["symbol","Symbol","Something that stands for or suggests something beyond its literal meaning."],
  ["symbol","Lotus Flower","Cultural symbol of purity, spiritual awakening, and rebirth.",["lotus"]],
  ["symbol","Sampaguita","Cultural symbol of purity, simplicity, humility, and honor."],
  ["symbol","Yin-yang","Cultural symbol of dualism, balance, and the harmony of opposing forces.",["yin yang"]],
  ["symbol","Green light","Symbol of unattainable dreams, hope, and the desire for the past."],
  ["symbol","Broken chain","Common symbol meaning freedom."],
  ["symbol","Guernica","Picasso artwork whose broken forms, crying figures, and animals symbolize war, suffering, human tragedy."],
  ["symbol","Sunflowers","Van Gogh artwork whose flowers symbolize life, joy, energy, and nature."],
  // context
  ["context","Meaning","The interpretation given to an image; different viewers may understand the same image differently."],
  ["context","Context","The situation, environment, culture, history, and purpose surrounding an image; it influences interpretation."],
  ["context","Cultural context","Culture affects how people understand symbols (white: weddings vs mourning).",["cultural"]],
  ["context","Historical context","Time period influences meaning (face mask before vs during COVID-19).",["historical"]],
  ["context","Social context","Social issues affect interpretation (raised fist: protest, resistance, empowerment, solidarity).",["social"]],
  ["context","Geographic context","Location influences meaning (umbrella: protection from rain vs sunlight).",["geographic","geographical context"]],
  ["context","Deeper Meaning","Context (Background) + Symbolism (Visual/Textual clues) = ?"]
];

/* ===== Added lessons (appended; existing items keep their positions so saved progress stays safe) =====
   Lesson 3: Digital Illustration, Graphic Design, and Typography (Graphical Arts slides)
   Lesson 4: Computer Generated Art (Computer Generated Art slides) */
window.LESSONS[3] = { name: "Digital Illustration, Graphic Design, and Typography", short: "Lesson 3" };
window.LESSONS[4] = { name: "Computer Generated Art", short: "Lesson 4" };

window.TOPICS.push(
  { id: "raster",    lesson: 3, icon: "🟦", name: "Raster Graphics" },
  { id: "vector",    lesson: 3, icon: "✒️", name: "Vector Graphics" },
  { id: "typeclass", lesson: 3, icon: "🔠", name: "Typography: Anatomy, Types & Kerning" },
  { id: "tracklead", lesson: 3, icon: "↔️", name: "Tracking & Leading" },
  { id: "csstype",   lesson: 3, icon: "💻", name: "Typography in CSS & SVG, Activity" },
  { id: "cgtypes",   lesson: 4, icon: "🤖", name: "Types of Computer-Generated Art" },
  { id: "cgcode",    lesson: 4, icon: "🐍", name: "Code Examples: 3D, Algorithmic & Generative" }
);

Object.assign(window.NOTES, {

raster: {
  must: [
    "Digital Illustration, Graphic Design, & Typography = the creative process of producing visual content for communication, branding, and artistic expression.",
    "Digital illustration = creating artwork and images. Graphic design = organizing visual elements to convey messages effectively. Typography = selecting and arranging fonts for readability and visual appeal.",
    "Raster graphics (bitmap graphics) = digital images structured as a grid of individual-colored squares called pixels (\"picture elements\").",
    "Raster images have a fixed width and height in pixels: 1920 x 1080 = 1,920 wide by 1,080 high, over 2 million data points.",
    "24-bit RGB: 3 channels (Red, Green, Blue), 8 bits each, 2^8 = 256 shades per channel = over 16.7 million colors. Grayscale = 8-bit. CMYK = printing, 4 channels.",
    "Raster images do not scale indefinitely: downscaling is generally seamless; upscaling (interpolation, e.g., Bilinear or Bicubic) causes blurriness, artifacts, and pixelation.",
    "JPEG/JPG = lossy, no transparency. PNG = lossless, transparency (alpha channel). WEBP = lossy and lossless, transparency. GIF = lossless, limited to 256 colors, binary transparency. RAW/TIFF = uncompressed/proprietary lossless.",
    "Lossy = degrades slightly each time it is saved (generation loss), irreversible, very small file. Lossless = zero quality loss no matter how many re-saves, fully reversible, moderate to large file."
  ],
  html: `
<h4>Digital Illustration, Graphic Design, and Typography</h4>
<p class="def"><b class="k">Digital Illustration, Graphic Design, &amp; Typography</b> is the creative process of producing visual content for <b class="k">communication, branding, and artistic expression</b>.</p>
<ul>
<li><b class="k">Digital illustration</b>: creating artwork and images.</li>
<li><b class="k">Graphic design</b>: organizing visual elements to convey messages effectively.</li>
<li><b class="k">Typography</b>: selecting and arranging fonts to enhance readability and visual appeal.</li>
</ul>
<p>These disciplines are widely used in <b>advertising, publishing, web design, marketing, and multimedia production</b>.</p>

<h4>Raster Graphics</h4>
<p class="def"><b class="k">Raster graphics</b> (also known as <b class="k">bitmap graphics</b>) are digital images structured as a grid of individual-colored squares called <b class="k">pixels</b> (short for "<b>picture elements</b>").</p>
<p>Think of it like a massive <b>mosaic or cross-stitch pattern</b>: every single square holds a specific color value, and when viewed from a distance, our eyes blend them together to form a coherent photograph or painting.</p>

<h5>1. Core Anatomy &amp; Technical Mechanics</h5>
<ul>
<li><b class="k">The Pixel Grid</b>: a raster image is bound by a <b>fixed width and height in pixels</b>. Example: 1920 x 1080 means 1,920 pixels wide by 1,080 pixels high, totaling over 2 million individual data points.</li>
<li><b class="k">Color Channels &amp; Bit Depth</b>: each pixel stores color data. In a standard <b>24-bit RGB</b> image, every pixel has <b>three channels</b> (Red, Green, Blue), each allocated <b>8 bits</b> (2<sup>8</sup> = <b>256 shades</b> per channel), allowing over <b>16.7 million</b> possible color combinations. Other formats: <b>Grayscale</b> (8-bit) and <b>CMYK</b> (used for printing, with 4 channels).</li>
<li><b class="k">Resolution Dependency</b>: because raster images are mapped to a fixed pixel grid, they do not scale indefinitely.
  <ul>
  <li><b>Downscaling</b>: compressing an image drops pixels, which is generally seamless.</li>
  <li><b>Upscaling (Interpolation)</b>: enlarging forces software to guess and "stretch" existing pixels or invent new ones using algorithms (like <b>Bilinear</b> or <b>Bicubic</b> interpolation), resulting in blurriness, artifacts, and <b>pixelation</b> (blocky, jagged edges).</li>
  </ul></li>
</ul>

<h5>2. Common File Formats &amp; Use Cases</h5>
<p>Different raster formats use different compression techniques:</p>
<table class="tbl">
<tr><th>Format</th><th>Compression type</th><th>Transparency</th><th>Primary use case</th></tr>
<tr><td><b>JPEG / JPG</b></td><td>Lossy (discards invisible color data to reduce file size)</td><td>No</td><td>Standard web photography, digital cameras, social media uploads.</td></tr>
<tr><td><b>PNG</b></td><td>Lossless (retains 100% of original pixel data)</td><td>Yes (Alpha channel)</td><td>Web graphics needing transparent backgrounds, UI wireframes, crisp line art/screenshots.</td></tr>
<tr><td><b>WEBP</b></td><td>Both lossy and lossless (modern Google format)</td><td>Yes</td><td>High-performance web optimization (smaller files than JPEG/PNG at comparable quality).</td></tr>
<tr><td><b>GIF</b></td><td>Lossless, but limited to 256 colors</td><td>Yes (binary transparency)</td><td>Animated loops, low-color retro graphics.</td></tr>
<tr><td><b>RAW / TIFF</b></td><td>Uncompressed / proprietary lossless</td><td>Varies</td><td>Professional photography, printing, archival storage where zero data loss is required.</td></tr>
</table>

<h5>Lossy vs Lossless (slide notes)</h5>
<table class="tbl">
<tr><th></th><th>Lossy</th><th>Lossless</th></tr>
<tr><td><b>Quality</b></td><td>Degrades slightly every time the file is compressed and saved again (<b>generation loss</b>)</td><td>Perfect preservation: <b>zero quality loss</b> however many times it is opened or re-saved</td></tr>
<tr><td><b>Reversible?</b></td><td>Irreversible: once the data is removed, the original cannot be recovered</td><td>Fully reversible</td></tr>
<tr><td><b>File size</b></td><td>Very small</td><td>Moderate to large</td></tr>
</table>

<div class="tip"><b>Memory trick (formats):</b> <b>J</b>PEG = <b>J</b>ust photos, lossy, no transparency. <b>P</b>NG = <b>P</b>erfect copy + transparent. <b>G</b>IF = <b>G</b>ot only 256 colors, animated. <b>W</b>EBP = <b>W</b>eb-optimized, both.</div>
<div class="trap"><b>Exam traps:</b> JPEG is <b>lossy</b> and has <b>no</b> transparency; PNG is <b>lossless</b> and <b>has</b> transparency. GIF is lossless but <b>limited to 256 colors</b>. WEBP is the one that supports <b>both</b> lossy and lossless. Downscaling is generally seamless; <b>upscaling</b> causes pixelation. 24-bit RGB = 3 channels x 8 bits = <b>16.7 million</b> colors; CMYK has <b>4</b> channels.</div>
`},

vector: {
  must: [
    "Vector graphics = digital images constructed using mathematical formulas. The file stores instructions for drawing geometric shapes: lines, curves, angles, shapes, and colors.",
    "Analogy: architectural blueprints or musical sheet music (raster = mosaic/cross-stitch).",
    "Building blocks: Anchor Points (Nodes), Paths (lines and curves), Bezier Curves (control handles), Strokes and Fills.",
    "Bezier curves are named after French engineer Pierre Bezier; control handles (tangent vectors) change slope, angle, and curvature.",
    "Stroke = thickness, style, color of the outline path. Fill = solid color, gradient, or pattern inside a closed path.",
    "Resolution independent: scales from a postage stamp to a skyscraper with zero pixelation or quality loss.",
    "Formats: SVG (XML-based, for the web), AI (Adobe Illustrator), EPS (Encapsulated PostScript, print), PDF (can embed vector paths and raster elements).",
    "Advantages: infinite scalability, tiny file sizes, non-destructive editing, DOM integration (SVG). Disadvantages: cannot achieve true photorealism, rendering overhead, file size grows with complexity, steeper learning curve, cross-platform rendering inconsistencies."
  ],
  html: `
<h4>Vector Graphics</h4>
<p class="def"><b class="k">Vector graphics</b>, unlike raster graphics (which rely on a fixed grid of colored pixels), are digital images constructed using <b class="k">mathematical formulas</b>. Instead of storing what color goes in every coordinate, a vector file stores <b>instructions telling the computer how to draw geometric shapes</b>: lines, curves, angles, shapes, and colors.</p>
<p>Think of it like a set of <b>architectural blueprints</b> or <b>musical sheet music</b> rather than a finished photograph. Whether on a tiny smartphone screen or projected onto a massive billboard, the math recalculates instantly to render the lines with absolute clarity.</p>

<h5>1. Core Anatomy &amp; Technical Mechanics</h5>
<ul>
<li><b class="k">Anchor Points (Nodes)</b>: the precise x, y coordinates on a plane where a path begins, ends, or changes direction.</li>
<li><b class="k">Paths (Lines &amp; Curves)</b>: the geometric trajectory connecting anchor points. Straight lines or curved paths.</li>
<li><b class="k">Bezier Curves</b>: named after French engineer <b>Pierre Bezier</b>; curves controlled by mathematical equations governed by <b>control handles (tangent vectors)</b>. Dragging the handles changes the slope, angle, and curvature of a path smoothly.</li>
<li><b class="k">Strokes and Fills</b>:
  <ul>
  <li><b>Stroke</b>: the thickness, style, and color of the outline path.</li>
  <li><b>Fill</b>: the solid color, gradient, or pattern contained inside a closed path.</li>
  </ul></li>
</ul>
<h5>Why Resolution Independence Matters</h5>
<p>Because vectors are pure mathematics (y = mx + b, curves via cubic polynomials, etc.), they are completely <b class="k">resolution-independent</b>. You can scale a vector logo down to the size of a postage stamp or up to fit the side of a skyscraper, and the edges stay perfectly crisp and sharp, with <b>zero pixelation or quality loss</b>.</p>

<h5>2. Common File Formats &amp; Use Cases</h5>
<table class="tbl">
<tr><th>Format</th><th>Technical description</th><th>Primary use case</th></tr>
<tr><td><b>SVG</b> (Scalable Vector Graphics)</td><td>An <b>XML-based</b> vector image format designed specifically for the web.</td><td>Website logos, UI icons, responsive web graphics, interactive charts. Because it is code, it can be styled with CSS and animated with JavaScript.</td></tr>
<tr><td><b>AI</b> (Adobe Illustrator)</td><td>Proprietary working file format containing layers, guides, and editing history.</td><td>Designing vector artwork, branding packages, complex vector illustrations.</td></tr>
<tr><td><b>EPS</b> (Encapsulated PostScript)</td><td>A legacy vector format used primarily for professional printing and cross-platform compatibility.</td><td>Sending print-ready assets to commercial printers and publishing houses.</td></tr>
<tr><td><b>PDF</b> (Portable Document Format)</td><td>A universal document format that can natively embed both vector paths and raster elements.</td><td>Vector-based reports, architectural diagrams, vector charts, print documents.</td></tr>
</table>

<h5>3. Advantages and Limitations in IT and Design</h5>
<p><b>Advantages:</b></p>
<ol type="a">
<li><b class="k">Infinite Scalability</b>: perfect for responsive design across mobile, tablet, and 4K desktop viewports.</li>
<li><b class="k">Tiny File Sizes</b>: a few coordinate points and math formulas take mere kilobytes, whereas a high-resolution raster equivalent could be megabytes.</li>
<li><b class="k">Non-Destructive Editing</b>: shapes, colors, and curves can be modified at any time without degrading the underlying image data.</li>
<li><b class="k">DOM Integration (SVG)</b>: SVG code can be injected directly into HTML, so developers can change icon colors via CSS on hover or dark-mode toggles.</li>
</ol>
<p><b>Disadvantages:</b></p>
<ol type="a">
<li><b>Inability to achieve true photorealism</b>: built from points, lines, curves, and fills, so unsuited for continuous-tone, highly detailed imagery like photographs.</li>
<li><b>High rendering overhead and performance bottlenecks</b>: SVGs can cause performance issues if not carefully managed (uses the processor to calculate paths, anti-aliasing, clips, and fills in real time).</li>
<li><b>Exponential file size growth with complexity.</b></li>
<li><b>Steeper authoring and editing learning curve</b>: requires a specialized skill set compared to raster editing.</li>
<li><b>Cross-platform rendering inconsistencies</b>: unexpected visual differences across operating systems, browsers, or rendering engines.</li>
</ol>

<table class="tbl">
<tr><th></th><th>Raster</th><th>Vector</th></tr>
<tr><td>Built from</td><td>Grid of pixels</td><td>Mathematical formulas (points, paths, curves)</td></tr>
<tr><td>Scaling</td><td>Loses quality when enlarged</td><td>Scales infinitely, always crisp</td></tr>
<tr><td>Best for</td><td>Photographs</td><td>Logos, icons, illustrations</td></tr>
<tr><td>Analogy</td><td>Mosaic / cross-stitch</td><td>Blueprint / sheet music</td></tr>
</table>

<div class="tip"><b>Memory trick (building blocks):</b> <b>A-P-B-S</b>: <b>A</b>nchor points, <b>P</b>aths, <b>B</b>ezier curves, <b>S</b>trokes and fills.</div>
<div class="trap"><b>Exam traps:</b> Stroke = the <b>outline</b>; Fill = the <b>inside</b>. Vector is NOT good for photorealism (that is a raster strength). SVG is <b>XML-based</b> and works with CSS/JavaScript. PDF can embed <b>both</b> vector and raster. EPS is <b>legacy</b>, for professional printing. AI is <b>proprietary</b> (Adobe Illustrator).</div>
`},

typeclass: {
  must: [
    "Typography is not just text to be read: it is visual shape, structure, and emotion.",
    "Anatomy of type: baseline, x-height, ascenders, descenders, serifs, terminal, counter, and cap height.",
    "Serif = traditional, authoritative, readable in print (Times New Roman, Georgia). Sans-Serif = modern, clean, high readability on digital screens (Inter, Roboto, Helvetica).",
    "Monospace = fixed-width character slots; coding environments and retro terminals (Fira Code, JetBrains Mono). Display & Script = decorative, expressive, low legibility in body text; hero sections and poster headers.",
    "Kerning = adjusting the horizontal space between two specific, individual characters (letterforms) for balance, rhythm, and uniformity. Example pair: AV vs II.",
    "Straight-sided letters (H, I, N, M) sit parallel with consistent spacing. Diagonal letters (A, V, W, Y) leave wide triangular gaps. Open/curved letters (O, C, T, P, F, L) leave negative space above or below.",
    "Kerning pairs to fix: AV, AW, AY, VA, YA. Slide notes: r + n looks like m; c + l looks like d (clear becomes dear)."
  ],
  html: `
<h4>III. Typography</h4>
<p class="def"><b class="k">Typography</b> is not just text to be read: it is <b>visual shape, structure, and emotion</b>.</p>
<p><b class="k">Anatomy of Type</b>: <b>baseline, x-height, ascenders, descenders, serifs, terminal, counter, and cap height</b>.</p>

<h5>Type Classification</h5>
<table class="tbl">
<tr><th>Type</th><th>Feel / use</th><th>Examples</th></tr>
<tr><td><b>Serif</b></td><td>Traditional, authoritative, readable in print</td><td>Times New Roman, Georgia</td></tr>
<tr><td><b>Sans-Serif</b></td><td>Modern, clean, high readability on digital screens</td><td>Inter, Roboto, Helvetica</td></tr>
<tr><td><b>Monospace</b></td><td>Fixed-width character slots; associated with coding environments and retro terminals</td><td>Fira Code, JetBrains Mono</td></tr>
<tr><td><b>Display &amp; Script</b></td><td>Decorative, expressive, low legibility in body text; reserved for hero sections and poster headers</td><td>(none listed on the slide)</td></tr>
</table>

<h4>A. Kerning</h4>
<p class="def"><b class="k">Kerning</b>: adjusting the space between individual letter pairs to create <b class="k">optical balance</b> (e.g., AV vs II).</p>
<p>Kerning is the process of adjusting the <b>horizontal space between two specific, individual characters (letterforms)</b> to achieve a visual sense of <b>balance, rhythm, and uniformity</b>. Software calculates default spacing from font metrics, but uniform spacing often creates optical illusions of awkward gaps or cramped collisions depending on how character shapes sit next to each other. <b>Kerning fixes these optical imbalances.</b></p>

<h5>The Core Problem: Geometry vs. Optical Perception</h5>
<p>Letters are not uniform rectangular blocks; they are irregular geometric shapes composed of diagonals, curves, stems, and crossbars:</p>
<ul>
<li><b>Straight-sided letters</b> (H, I, N, M) sit parallel to each other, creating natural, consistent spacing.</li>
<li><b>Diagonal letters</b> (A, V, W, Y) slope outward or inward, leaving <b>wide open triangular gaps</b> next to straight or other diagonal letters.</li>
<li><b>Open/curved letters</b> (O, C, T, P, F, L) leave large areas of <b>negative space</b> above or below their crossbars and stems.</li>
</ul>
<h5>Slide notes</h5>
<ul>
<li><b>r n</b> becomes <b>m</b> (kerning).</li>
<li><b>c l</b> becomes <b>d</b>: "clear" becomes "dear".</li>
<li>Pairs that need kerning: <b>AV, AW, AY, VA, YA</b>.</li>
</ul>

<div class="tip"><b>Memory trick (type classes):</b> <b>Serif</b> = <b>S</b>tories in print (tradition). <b>Sans</b> = <b>S</b>creens (clean). <b>Mono</b> = <b>M</b>achine code. <b>Display/Script</b> = <b>D</b>ecor only (not body text).</div>
<div class="trap"><b>Exam traps:</b> Kerning works on <b>two specific letters</b> (pair by pair), not a whole word. Diagonal letters are <b>A, V, W, Y</b>; straight-sided are <b>H, I, N, M</b>; open/curved are <b>O, C, T, P, F, L</b>. Sans-serif is for digital screens; serif is for print. Display and script have <b>low legibility</b> in body text.</div>
`},

tracklead: {
  must: [
    "Tracking (letter-spacing) = the uniform adjustment of horizontal space across an entire word, line, or block of text. Kerning = two specific letters only.",
    "Positive (loose/expanded) tracking = airy, open, elegant, modern. Negative (tight/condensed) = dense, solid, heavy, punchy; used for large display headings. Normal = the font designer's default.",
    "Rule: as type size goes up, tracking should go down; as type size goes down, tracking should go up.",
    "Large headlines/logos (24pt to 72pt+): tight (negative) tracking. Body text (10pt to 14pt): normal or slightly loose. Tiny text/UI captions (8pt to 10pt): loose (positive). All-caps text: always add tracking.",
    "Leading (pronounced \"led-ing\") = the vertical space between consecutive baselines of text. Named after the strips of lead alloy used in manual metal typesetting.",
    "Leading is measured baseline to baseline, not from the bottom of one letter to the top of another. Optimal web leading is typically 1.4x to 1.6x font size.",
    "Body text leading = 120% to 150% of font size (16pt font = 20pt to 24pt). Headlines (32pt+) = 100% to 110% or slight negative.",
    "Short lines (30 to 45 characters) need tighter leading; long lines (75 to 90+ characters) need looser leading. Large x-height typefaces need more leading."
  ],
  html: `
<h4>B. Tracking</h4>
<p class="def"><b class="k">Tracking</b> (often referred to as <b class="k">letter-spacing</b>) is the <b>uniform adjustment of horizontal space across an entire word, line, or block of text</b>.</p>
<p>Unlike kerning, which targets the optical gap between two individual letters (like AV), tracking affects <b>every single letter space equally</b> throughout the selected text. Think of it as stretching or compressing the breath between all characters uniformly.</p>
<p><b>The core purpose: density and rhythm.</b> Tracking changes the overall texture, weight, and legibility of a text block by altering its density:</p>
<ol type="a">
<li><b class="k">Positive Tracking</b> (Loose / Expanded): letters spread farther apart. Adds a sense of airiness, openness, elegance, or modernity.</li>
<li><b class="k">Negative Tracking</b> (Tight / Condensed): letters pulled closer together. Creates a dense, solid visual block, often used to make large display headings feel heavy, punchy, and cohesive.</li>
<li><b class="k">Normal Tracking</b> (Default): the font designer's standard spacing, optimized for normal reading conditions.</li>
</ol>

<h5>Tracking Rule of Thumb Across Scale</h5>
<p class="def">As type size goes <b>up</b>, tracking should go <b>down</b>; as type size goes <b>down</b>, tracking should go <b>up</b>.</p>
<table class="tbl">
<tr><th>Text</th><th>Size</th><th>Tracking</th><th>Why</th></tr>
<tr><td><b>Large headlines &amp; logos</b></td><td>24pt to 72pt+</td><td><b>Tight (negative)</b></td><td>Large capitals create big gaps of negative space; pulling them closer prevents them feeling disconnected and gives a bold, impactful structure.</td></tr>
<tr><td><b>Body text</b></td><td>10pt to 14pt</td><td><b>Normal or slightly loose</b></td><td>Read quickly in long blocks; squishing letters too tightly destroys legibility because shapes blur into one another.</td></tr>
<tr><td><b>Tiny text / UI captions</b></td><td>8pt to 10pt</td><td><b>Loose (positive)</b></td><td>Small text on mobile screens or labels becomes illegible if characters crowd; a bit of positive tracking keeps letter shapes distinct.</td></tr>
<tr><td><b>All-caps text</b></td><td>any</td><td><b>Always add tracking</b></td><td>Uppercase geometry creates immense visual density (e.g., READING VISUAL ARTS); a touch of tracking makes it easier to read and more sophisticated.</td></tr>
</table>

<h4>C. Leading</h4>
<p class="def"><b class="k">Leading</b> (pronounced "<b>led-ing</b>"): vertical spacing between baselines. Optimal web leading is typically <b>1.4x to 1.6x</b> font size.</p>
<p>The term comes from the era of <b>manual metal typesetting</b>, where printers inserted physical strips of <b>lead alloy</b> between rows of metal type to push the lines of text apart vertically.</p>

<h5>The Core Anatomy: Baseline to Baseline</h5>
<ol type="a">
<li><b class="k">Baseline</b>: the invisible horizontal line upon which most letters sit (e.g., the bottom of H, m, x).</li>
<li><b class="k">Descenders</b>: parts of lowercase letters that dip <b>below</b> the baseline (g, p, y, j, q).</li>
<li><b class="k">Ascenders</b>: parts of lowercase letters that extend <b>above</b> the x-height (b, d, h, k, l).</li>
<li><b>Leading measurement</b>: from the baseline of one line to the baseline of the line directly below it (not the space between the bottom of one letter and the top of another).</li>
</ol>

<h5>Why Leading Matters: Legibility and Eye Tracking</h5>
<ul>
<li><b>Too tight</b> (insufficient leading): descenders from the top line collide with ascenders from the bottom line (the tail of a g touching the loop of a b below). Lines look cramped, with dense visual noise. The eye struggles to find the start of the next line (a phenomenon known as <b>doubling</b>).</li>
<li><b>Too loose</b> (excessive leading): lines become visually isolated <b>islands</b> rather than a cohesive paragraph block. The eye loses momentum moving down the page, slowing comprehension.</li>
<li><b>Optimal leading</b>: creates a comfortable horizontal "river" for the eye to glide across and drop down to the next line.</li>
</ul>

<h5>Rules of Thumb: How to Set Leading</h5>
<ol type="a">
<li><b>The Standard Percentage Rule</b>
  <ul>
  <li><b>Body text</b>: <b>120% to 150%</b> of the font size. Example: a 16pt body font has optimal leading of 20pt to 24pt.</li>
  <li><b>Headlines / display text (32pt+)</b>: tighter leading (<b>100% to 110%</b>) or even slight negative leading. Large letters have wide open counter spaces, so standard 140% leading makes headlines look like they are falling apart.</li>
  </ul></li>
<li><b>Line Length (Measure)</b>
  <ul>
  <li><b>Short lines (30 to 45 characters)</b>: tighter leading, because the eye does not travel far back to the left margin.</li>
  <li><b>Long lines (75 to 90+ characters)</b>: looser leading, so the reader does not jump to the wrong line when sweeping back.</li>
  </ul></li>
<li><b>Typeface characteristics</b>: typefaces with <b>large x-heights</b> need <b>more leading</b>, because they take up more vertical space within the line.</li>
</ol>

<h5>Summary: Kerning vs Tracking vs Leading</h5>
<table class="tbl">
<tr><th>Term</th><th>What it adjusts</th><th>Scope</th><th>Primary design goal</th></tr>
<tr><td><b>Kerning</b></td><td>Space between two specific letters (A and V)</td><td>Localized / pair-by-pair</td><td>Fixes optical anomalies and jagged gaps</td></tr>
<tr><td><b>Tracking</b></td><td>Space across all letters in a word or block</td><td>Global / paragraph-wide</td><td>Controls overall density, mood, and legibility at different scales</td></tr>
<tr><td><b>Leading</b></td><td>Vertical space between lines of text</td><td>Vertical layout</td><td>Prevents lines from colliding and controls vertical rhythm</td></tr>
</table>

<div class="tip"><b>Memory trick (the three):</b> <b>K</b>erning = <b>K</b>ouples (a pair of letters). <b>T</b>racking = <b>T</b>ogether (all letters). <b>L</b>eading = <b>L</b>ines (vertical gap between lines). Bigger type = tighter tracking; smaller type = looser tracking.</div>
<div class="trap"><b>Exam traps:</b> Tracking is <b>uniform</b> across all letters; kerning is <b>pair by pair</b>. Leading is measured <b>baseline to baseline</b>. Large headings get <b>tight</b> tracking and <b>100% to 110%</b> leading; body gets <b>120% to 150%</b>. <b>All-caps</b> always needs added tracking. Tiny captions need <b>loose</b> tracking.</div>
`},

csstype: {
  must: [
    "Tracking in CSS = letter-spacing. Leading in CSS = line-height. Units: px, em, rem.",
    "Print/graphic design (Figma, InDesign, Illustrator): the parameter is Leading, set in absolute points (pt or px), e.g., 16pt font with 24pt leading. Web (CSS): line-height, set as a unitless multiplier, percentage, or pixel value; unitless is best practice, e.g., font-size: 16px; line-height: 1.5.",
    "Always use unitless line-height (1.5) instead of fixed pixels (24px): unitless values are inherited proportionally by child elements, preventing line overlaps when child text changes size.",
    "Risky: line-height: 1.5rem or line-height: 150%. A child with a different font size inherits a rigid height that does not match its text, causing overlap or awkward spread.",
    "Use rem for almost everything: font-size, margins/padding, line heights, container widths. 1 rem = 16px; 1.5 rem = 24px; 2 rem = 32px. Scaling the root font size scales the whole site proportionally (accessibility).",
    "Use em for local component sizing (padding or margins inside a button or icon badge) so internal padding scales when the font-size changes.",
    "px = the smallest single point of light on a display; an absolute length unit in CSS, 1/96th of an inch at an idealized viewing distance.",
    "SVG logo: save the file as logo.svg and show it with an img tag; the vector stays sharp at any size."
  ],
  html: `
<h4>Implementation in Web Development &amp; CSS</h4>
<p>In modern web design, <b class="k">tracking</b> is controlled using the CSS property <code>letter-spacing</code>. Depending on the design tool or framework, it is written in <b>pixels (px), ems (em), or rems (rem)</b>.</p>
<pre class="code"><code>/* Bold uppercase hero header with loose tracking */
h1 {
  font-size: 3rem;
  text-transform: uppercase;
  letter-spacing: 0.15em;   /* expands letter spacing proportionally */
}

/* Tightening tracking for a massive, heavy display title */
.hero-title {
  font-size: 5rem;
  letter-spacing: -0.03em;  /* pulls large letters slightly closer */
}

/* Breathing room for small uppercase metadata or UI tags */
.tag {
  font-size: 0.75rem;
  letter-spacing: 0.08em;
}</code></pre>

<h5>Technical Implementation in CSS vs. Desktop Publishing</h5>
<table class="tbl">
<tr><th>Environment</th><th>Parameter name</th><th>How it functions</th><th>Example value</th></tr>
<tr><td><b>Print / Graphic Design</b> (Figma, InDesign, Illustrator)</td><td><b>Leading</b></td><td>Set in absolute points (pt or px) representing baseline-to-baseline distance.</td><td>16pt font with 24pt leading</td></tr>
<tr><td><b>Web Development</b> (CSS)</td><td><b>line-height</b></td><td>Set as a unitless multiplier, percentage, or pixel value. <b>Unitless is best practice.</b></td><td><code>font-size: 16px; line-height: 1.5;</code></td></tr>
</table>

<h5>CSS Best Practices</h5>
<pre class="code"><code>/* Body text: unitless multiplier (1.5 x font size = 24px) */
p {
  font-size: 1rem;     /* 16px */
  line-height: 1.5;    /* computes to 24px leading */
}

/* Big display headline: tighter vertical leading */
h1 {
  font-size: 3.5rem;   /* 56px */
  line-height: 1.1;    /* computes to ~61.6px leading */
}</code></pre>
<div class="tip"><b>Pro tip:</b> always use <b class="k">unitless</b> values (<code>line-height: 1.5</code>) instead of fixed pixels (<code>line-height: 24px</code>). Unitless values are inherited proportionally by child elements, preventing line overlaps if child text changes font size.</div>
<p><b class="k">Unitless values</b> in CSS are numbers written without any unit attached. The most famous use is <code>line-height: 1.5</code>. It passes down a pure multiplier to child elements: every element multiplies <b>its own font-size</b> by 1.5 to calculate its line-height. If a child has a smaller or larger font size, its line height scales automatically and safely.</p>
<p><b>Risky:</b> <code>line-height: 1.5rem</code> or <code>line-height: 150%</code>. If a child element has a different font size, it inherits a rigid height that does not match its text, often causing text to overlap or spread out awkwardly.</p>

<h5>rem, em, and px</h5>
<ul>
<li>Use <b class="k">rem</b> for almost everything by default: font-size, layout margins/padding, line heights, and container widths. This preserves <b>accessibility</b>: scaling the root font size (e.g., when users zoom text) scales the entire site proportionally.
  <ul><li><b>1 rem = 16px</b>; <b>1.5 rem = 24px</b>; <b>2 rem = 32px</b></li></ul></li>
<li>Use <b class="k">em</b> for <b>local component sizing</b>: padding or margins inside a button or icon badge, so when you change the button's font-size its internal padding scales automatically.</li>
<li><b class="k">px</b> (pixel): the smallest single point or physical dot of light that can make up an image or text on a display. In CSS a pixel is an <b>absolute length unit</b>: 1/96th of an inch relative to an idealized viewing distance.</li>
</ul>
<p><b>Example</b> combining the ideas:</p>
<pre class="code"><code>h1 {
  font-size: 3.5rem;
  text-transform: uppercase;
  letter-spacing: 0.30em;
  line-height: 1.1;
}</code></pre>

<h5>Typography with SVG</h5>
<p>The sample page styles a <b>.tag</b> (small, uppercase, gray, bold, letter-spacing 0.08em), a <b>.hero-title</b> (5rem, bold, letter-spacing -0.03em), an <b>h1</b> (3.5rem, uppercase, letter-spacing 0.30em, line-height 1.1), and a <b>p</b> (1rem, max-width 800px, centered). Note that the paragraph on the slide uses <code>line-height: 3.5</code>, which is far too loose: that is the "too loose" leading problem the activity asks you to fix.</p>
<p>An inline SVG uses a <code>viewBox</code> and shapes such as <code>&lt;rect&gt;</code>, <code>&lt;circle&gt;</code>, <code>&lt;polygon&gt;</code>, and <code>&lt;text&gt;</code>:</p>
<pre class="code"><code>&lt;svg viewBox="0 0 300 200" xmlns="http://www.w3.org/2000/svg"&gt;
  &lt;rect width="300" height="200" fill="#f4f4f4"/&gt;
  &lt;circle cx="150" cy="80" r="50" fill="#4CAF50"/&gt;
  &lt;polygon points="150,40 190,90 110,90" fill="#2196F3"/&gt;
  &lt;text x="150" y="160" text-anchor="middle"
        font-size="20" fill="#333"&gt;SVG Graphic&lt;/text&gt;
&lt;/svg&gt;</code></pre>
<p>The <b>logo</b> example: a blue background circle (r=140, fill #2196F3), a white decorative ring (<code>fill="none" stroke="white" stroke-width="8"</code>), and a white bold letter <b>F</b> centered with <code>text-anchor="middle"</code>. <b>Save this file in Notepad as logo.svg</b>, then show it in the page with <code>&lt;img src="logo.svg" alt="Logo" class="logo"&gt;</code> inside a <code>.logo-container</code> (width 50%, margin auto) with the logo at <code>width:100%; height:auto</code>.</p>

<h5>Activities</h5>
<ul>
<li><b>Critique</b> the given pictures in terms of typography.</li>
<li><b>Group work (2 or 3 members)</b>: modify <b>index.html</b> by resizing the font height, sizing, etc., observing <b>kerning, leading, tracking</b>. Also use an <b>SVG logo</b> of your choice.</li>
</ul>

<div class="tip"><b>Memory trick (units):</b> <b>rem</b> = <b>R</b>oot (whole site, accessibility). <b>em</b> = <b>E</b>lement (local component). <b>px</b> = absolute (1/96 inch). Tracking = <code>letter-spacing</code>; leading = <code>line-height</code>.</div>
<div class="trap"><b>Exam traps:</b> Best practice for line-height is <b>unitless</b> (1.5), NOT <code>1.5rem</code>, <code>150%</code>, or <code>24px</code>. Use <b>rem</b> for almost everything and <b>em</b> for local component sizing. 1 rem = 16px by default. Print calls it <b>leading</b>; CSS calls it <b>line-height</b>.</div>
`},

cgtypes: {
  must: [
    "Computer-generated art = artwork created with the assistance of computers, software, or algorithms.",
    "Five types: Digital Painting, Vector Art, 3D Art, Algorithmic Art, Generative Art.",
    "Digital painting = made with drawing tablets and software (Photoshop, Procreate). The artist uses a stylus like a brush or pencil, with the screen as the digital canvas.",
    "Vector art = uses mathematical equations; scalable, high quality at any rate. Digital graphics made from geometric formulas (points, lines, curves, shapes on a Cartesian plane) rather than a grid of pixels.",
    "3D art = created through modeling software; used in architecture, movies, video games (Blender, Maya, Autodesk 3ds Max).",
    "Algorithmic art = generated using mathematical formulas or code.",
    "Generative art = artwork generated through automated systems: uses rules, relies on randomness, produces unique results (fractals, procedural landscapes, AI-generated imagery)."
  ],
  html: `
<h4>II. Computer Generated Art</h4>
<p class="def"><b class="k">Computer-generated art</b> refers to artwork created with the assistance of <b class="k">computers, software, or algorithms</b>.</p>

<h5>Types of Computer-Generated Art</h5>
<table class="tbl">
<tr><th>#</th><th>Type</th><th>What it is</th><th>Examples</th></tr>
<tr><td>1</td><td><b>Digital Painting</b></td><td>Created using <b>drawing tablets and software</b>.</td><td>Photoshop, Procreate</td></tr>
<tr><td>2</td><td><b>Vector Art</b></td><td>Uses <b>mathematical equations</b>. Scalable, high quality at any rate.</td><td></td></tr>
<tr><td>3</td><td><b>3D Art</b></td><td>Created through <b>modeling software</b>. Used in architecture, movies, video games.</td><td>Blender, Maya, Autodesk 3ds Max</td></tr>
<tr><td>4</td><td><b>Algorithmic Art</b></td><td>Generated using <b>mathematical formulas or code</b>.</td><td></td></tr>
<tr><td>5</td><td><b>Generative Art</b></td><td>Artwork generated through <b>automated systems</b>. <b>Uses rules</b>, <b>relies on randomness</b>, <b>produces unique results</b>.</td><td>Fractals, procedural landscapes, AI-generated imagery</td></tr>
</table>

<h5>Digital Painting</h5>
<p><b class="k">Digital painting</b> uses computer software such as <b>Adobe Photoshop</b> with a <b>graphics tablet and stylus pen</b>. An artist operates the stylus like a <b>brush or pencil</b> to execute illustration and painting techniques within a software program, using a computer screen or tablet as the <b>digital canvas</b>.</p>

<h5>Vector Art</h5>
<p><b class="k">Vector art</b> is digital graphics made from <b>geometric formulas</b>, such as <b>points, lines, curves, and shapes on a Cartesian plane</b>, rather than a grid of pixels.</p>

<h5>3D Art</h5>
<p><b class="k">3D art</b> is created through <b>modeling software</b> and used in architecture, movies, and video games (e.g., <b>Blender, Maya, Autodesk 3ds Max</b>). In the slides, 3D scenes are created and animated with Blender's Python module (<code>bpy</code>): see the next topic.</p>

<h5>Algorithmic vs Generative Art</h5>
<ul>
<li><b class="k">Algorithmic art</b>: generated using mathematical formulas or code. The slide examples are 100 random colored circles and a color spiral.</li>
<li><b class="k">Generative art</b>: artwork generated through automated systems that <b>use rules</b>, <b>rely on randomness</b>, and <b>produce unique results</b>. The slide examples are a fractal tree, a colorful fractal tree, the Sierpinski triangle, and a procedural landscape.</li>
</ul>

<div class="tip"><b>Memory trick (the five):</b> <b>D-V-3-A-G</b>: <b>D</b>igital painting, <b>V</b>ector, <b>3</b>D, <b>A</b>lgorithmic, <b>G</b>enerative. Generative = <b>R-R-U</b>: <b>R</b>ules, <b>R</b>andomness, <b>U</b>nique results.</div>
<div class="trap"><b>Exam traps:</b> Digital painting = tablet + software (Photoshop, Procreate). 3D art = modeling software (Blender, Maya, 3ds Max). Algorithmic = <b>formulas or code</b>; generative = <b>automated systems with rules and randomness</b> (unique results). Vector art uses <b>mathematical equations</b>, not pixels. AI-generated imagery is listed under <b>generative</b> art.</div>
`},

cgcode: {
  must: [
    "3D animation in Blender uses Python (import bpy). Steps: delete existing objects, add a primitive (cube or UV sphere), insert keyframes (keyframe_insert), then set frame_start and frame_end.",
    "Rotating cube: rotation_euler from (0,0,0) at frame 1 to (0,0,math.radians(360)) at frame 100: a 360-degree rotation around the Z-axis.",
    "Bouncing ball: UV sphere with location keyframes at frames 1, 25, 50, 75, 100, moving between z = 0 and z = 5.",
    "Spiral motion: for frame in range(1, 201), angle = frame * 0.1; x = cos(angle) * 5, y = sin(angle) * 5, z = frame * 0.03, with a keyframe on each frame.",
    "Algorithmic art examples (matplotlib): 100 random colored circles (random.uniform for position and radius, random.random for RGB color, alpha=0.5, black background); color spiral of 1000 points (angle = i * 0.1, radius = 0.1 * i).",
    "Generative art examples: Fractal Tree (recursive draw_tree, branch angle -20 and +20, length * 0.75, depth - 1, stops when depth == 0); Colorful Fractal Tree (random colors, angle 25); Sierpinski Triangle (50,000 points, move halfway to a random vertex); Procedural Landscape (random terrain smoothed by averaging neighbors, 8 times).",
    "Activity: create a simple logo/design/image using Digital Painting, Algorithmic Art, or Generative Art, in pairs or groups of three."
  ],
  html: `
<h4>3D Art with Blender (Python <code>bpy</code>)</h4>
<p>Blender is scripted with Python. Every example starts with <code>import bpy</code>: delete existing objects, add a primitive, insert <b class="k">keyframes</b>, then set the frame range.</p>

<h5>1. Rotating cube</h5>
<ul>
<li>Delete existing objects, then add a <b>cube</b> at (0, 0, 0).</li>
<li><b>Frame 1</b>: <code>rotation_euler = (0, 0, 0)</code>, keyframe on <code>"rotation_euler"</code>.</li>
<li><b>Frame 100</b>: <code>rotation_euler = (0, 0, math.radians(360))</code>: a full <b>360-degree rotation around the Z-axis</b>.</li>
<li><code>frame_start = 1</code>, <code>frame_end = 100</code>. Prints "Animation created!".</li>
</ul>
<pre class="code"><code>bpy.ops.mesh.primitive_cube_add(location=(0, 0, 0))
cube = bpy.context.object
cube.rotation_euler = (0, 0, 0)
cube.keyframe_insert(data_path="rotation_euler", frame=1)
cube.rotation_euler = (0, 0, math.radians(360))
cube.keyframe_insert(data_path="rotation_euler", frame=100)</code></pre>

<h5>2. Bouncing Ball Animation</h5>
<ul>
<li>Creates a <b>UV sphere</b> (radius=1) at (0, 0, 0).</li>
<li>Keyframes on <code>"location"</code>: frame 1 = (0,0,0), frame 25 = (0,0,5), frame 50 = (0,0,0), frame 75 = (0,0,5), frame 100 = (0,0,0). The ball moves up and down along the <b>Z-axis</b> (0 to 5).</li>
<li>Frame range 1 to 100.</li>
</ul>

<h5>3. Spiral Motion Animation</h5>
<ul>
<li>Creates a UV sphere with <b>radius=0.5</b>.</li>
<li>A <code>for</code> loop over <code>range(1, 201)</code>: <code>angle = frame * 0.1</code>; location = (<code>cos(angle) * 5</code>, <code>sin(angle) * 5</code>, <code>frame * 0.03</code>); a keyframe is inserted on every frame. The sphere moves in a circle of radius 5 while rising, which forms a <b>spiral</b>.</li>
<li>Frame range 1 to 200.</li>
</ul>

<h4>Algorithmic Art (Python + matplotlib)</h4>
<h5>100 Random Colored Circles</h5>
<ul>
<li>Figure size 8 x 8; loop 100 times.</li>
<li><b>Random position</b>: <code>random.uniform(0, 100)</code> for x and y. <b>Random radius</b>: <code>random.uniform(1, 10)</code>. <b>Random RGB color</b>: three <code>random.random()</code> values.</li>
<li><code>plt.Circle(...)</code> with <code>alpha=0.5</code> (transparency); <code>ax.add_artist(circle)</code>.</li>
<li>Axes limits 0 to 100, <code>set_aspect('equal')</code>, <b>black background</b> for better contrast. Title: "Computer-Generated Art: 100 Random Colored Circles".</li>
</ul>
<h5>Color Spiral</h5>
<ul>
<li>Loop of <b>1000</b> points: <code>angle = i * 0.1</code>, <code>radius = 0.1 * i</code>; <code>x = radius * cos(angle)</code>, <code>y = radius * sin(angle)</code>.</li>
<li>Uses <code>plt.scatter</code> with a color built from <code>sin(i/20)**2</code>, <code>cos(i/30)**2</code>, <code>sin(i/40)**2</code>; size <code>s = i/10 + 1</code>; <code>alpha=0.8</code>; <code>plt.axis("off")</code>.</li>
</ul>

<h4>Generative Art (Python + matplotlib)</h4>
<h5>Fractal Tree</h5>
<ul>
<li>A <b>recursive</b> function <code>draw_tree(x, y, angle, length, depth)</code>. It returns when <code>depth == 0</code> (the <b>base case</b>).</li>
<li>It calculates the branch endpoint with <code>cos</code> and <code>sin</code> of the angle, draws the branch (green, <code>linewidth=depth</code>), then calls itself twice: <b>angle - 20</b> and <b>angle + 20</b>, with <b>length * 0.75</b> and <b>depth - 1</b>.</li>
<li>Called as <code>draw_tree(0, 0, 90, 100, 10)</code>: starts at the bottom center, pointing up (90 degrees), length 100, depth 10.</li>
</ul>
<h5>Colorful Fractal Tree</h5>
<ul><li>Same tree, but each branch gets a <b>random color</b> and the branching angle is <b>25</b> degrees (angle - 25 and angle + 25). Because of the randomness, every run produces a <b>unique</b> picture. Figure size 10 x 10.</li></ul>
<h5>Sierpinski Triangle (the chaos game)</h5>
<ul>
<li>Triangle vertices: (0, 0), (1, 0), (0.5, 0.866). Start at (0.25, 0.25).</li>
<li>Repeat <b>50,000</b> times: choose a <b>random vertex</b> and move <b>halfway</b> toward it: <code>x = (x + vx) / 2</code>, <code>y = (y + vy) / 2</code>. Plot the points (blue, <code>s=0.1</code>).</li>
</ul>
<h5>Procedural Landscape</h5>
<ul>
<li>200 x 200 terrain from <code>np.random.rand(height, width)</code> (random numbers).</li>
<li><b>Smooth</b> it 8 times by averaging each cell with its four neighbors (<code>np.roll</code> up, down, left, right, divided by 5).</li>
<li>Display with <code>plt.imshow(terrain, cmap='terrain')</code> and a colorbar labeled <b>Elevation</b>.</li>
</ul>

<h5>Activity</h5>
<p>Use any tool or application to create a simple <b>logo/design/image</b> using either <b>Digital Painting, Algorithmic Art, or Generative Art</b>. Work in a <b>pair or group of three</b>. Send the image by email with the subject header <b>RVA_CompGen_18Nov26_&lt;surname1&gt;_&lt;surname2&gt;_&lt;surname3&gt;</b>; the filename uses the same pattern.</p>

<div class="tip"><b>Memory trick (which is which):</b> Circles and spiral = <b>algorithmic</b> (formulas/code). Trees, Sierpinski triangle, landscape = <b>generative</b> (rules + randomness, fractals, procedural). Blender <code>bpy</code> = <b>3D</b>. Tree numbers: <b>20</b> degrees, <b>0.75</b> length, <b>depth 10</b>; colorful tree uses <b>25</b>.</div>
<div class="trap"><b>Exam traps:</b> The fractal tree stops when <b>depth == 0</b>. Sierpinski moves <b>halfway</b> (divide by 2) to a <b>random vertex</b>, 50,000 times. The landscape is smoothed <b>8</b> times. Bouncing ball moves <b>up and down (Z)</b> between 0 and 5; the cube <b>rotates 360 degrees</b> around Z over 100 frames; the spiral runs 200 frames. Fractals, procedural landscapes, and AI-generated imagery are all <b>generative</b>.</div>
`}

});

/* Glossary / flashcard terms for Lessons 3 and 4 (appended) */
window.FACTS.push(
  // raster
  ["raster","Digital Illustration, Graphic Design, & Typography","The creative process of producing visual content for communication, branding, and artistic expression.",["digital illustration graphic design and typography"]],
  ["raster","Digital illustration","Creating artwork and images.",["digital illustration"]],
  ["raster","Graphic design","Organizing visual elements to convey messages effectively."],
  ["raster","Typography (definition)","Selecting and arranging fonts to enhance readability and visual appeal; visual shape, structure, and emotion."],
  ["raster","Raster graphics","Also known as bitmap graphics: digital images structured as a grid of individual-colored squares called pixels.",["bitmap graphics","raster graphic","bitmap","raster"]],
  ["raster","Pixel","Short for \"picture element\": one individual-colored square in a raster image's grid.",["pixels","picture element"]],
  ["raster","24-bit RGB","Three channels (Red, Green, Blue), 8 bits each; 256 shades per channel, over 16.7 million colors.",["24 bit rgb","rgb"]],
  ["raster","CMYK","Color format used for printing, with 4 channels.",["cmyk"]],
  ["raster","Interpolation","Upscaling method where software guesses and stretches pixels using algorithms such as Bilinear or Bicubic, causing blurriness, artifacts, and pixelation.",["upscaling"]],
  ["raster","Pixelation","Blocky, jagged edges that appear when a raster image is enlarged.",["pixelated"]],
  ["raster","JPEG / JPG","Lossy raster format with no transparency; used for web photography, digital cameras, and social media uploads.",["jpeg","jpg"]],
  ["raster","PNG","Lossless raster format with transparency (alpha channel); web graphics with transparent backgrounds, UI wireframes, crisp line art and screenshots.",["png"]],
  ["raster","WEBP","Modern Google raster format that is both lossy and lossless, with transparency; smaller files than JPEG/PNG at comparable quality.",["webp"]],
  ["raster","GIF","Lossless raster format limited to 256 colors, with binary transparency; animated loops and low-color retro graphics.",["gif"]],
  ["raster","RAW / TIFF","Uncompressed / proprietary lossless raster formats for professional photography, printing, and archival storage.",["raw","tiff","raw tiff"]],
  ["raster","Lossy","Compression that degrades quality slightly every time the file is saved again (generation loss); irreversible; very small file.",["lossy compression"]],
  ["raster","Lossless","Compression with perfect preservation: zero quality loss however many times it is re-saved; fully reversible; moderate to large file.",["lossless compression"]],
  ["raster","Generation loss","Slight quality degradation each time a lossy file is compressed and saved again.",[]],
  // vector
  ["vector","Vector graphics","Digital images constructed using mathematical formulas; the file stores instructions for drawing lines, curves, angles, shapes, and colors.",["vector","vector graphic"]],
  ["vector","Anchor points (nodes)","The precise x, y coordinates where a path begins, ends, or changes direction.",["anchor point","anchor points","nodes","node"]],
  ["vector","Paths","The geometric trajectory (straight or curved) connecting anchor points.",["path"]],
  ["vector","Bezier curves","Curves controlled by mathematical equations and control handles (tangent vectors); named after French engineer Pierre Bezier.",["bezier curve","bezier","bézier curves"]],
  ["vector","Stroke","The thickness, style, and color of the outline path.",[]],
  ["vector","Fill","The solid color, gradient, or pattern contained inside a closed path.",[]],
  ["vector","Resolution independence","Vectors are pure mathematics, so they scale from postage stamp to skyscraper with zero pixelation or quality loss.",["resolution independent"]],
  ["vector","SVG","Scalable Vector Graphics: an XML-based vector format designed for the web; logos, UI icons, responsive graphics, interactive charts; styled with CSS, animated with JavaScript.",["scalable vector graphics"]],
  ["vector","AI (Adobe Illustrator)","Proprietary vector working file with layers, guides, and editing history; used for vector artwork and branding packages.",["adobe illustrator","ai file"]],
  ["vector","EPS","Encapsulated PostScript: a legacy vector format for professional printing and cross-platform compatibility.",["encapsulated postscript"]],
  ["vector","PDF","Portable Document Format: a universal format that can embed both vector paths and raster elements.",["portable document format"]],
  // typeclass
  ["typeclass","Anatomy of type","Baseline, x-height, ascenders, descenders, serifs, terminal, counter, and cap height.",[]],
  ["typeclass","Serif (Lesson 3)","Traditional, authoritative, readable in print; e.g., Times New Roman, Georgia.",["serif"]],
  ["typeclass","Sans-Serif (Lesson 3)","Modern, clean, high readability on digital screens; e.g., Inter, Roboto, Helvetica.",["sans serif","sans-serif"]],
  ["typeclass","Monospace","Fixed-width character slots; associated with coding environments and retro terminals; e.g., Fira Code, JetBrains Mono.",["mono space"]],
  ["typeclass","Display & Script (Lesson 3)","Decorative, expressive, low legibility in body text; reserved for hero sections and poster headers.",["display and script"]],
  ["typeclass","Kerning","Adjusting the horizontal space between two specific, individual letters to create optical balance, rhythm, and uniformity (e.g., AV vs II).",[]],
  ["typeclass","Optical balance","The goal of kerning: fixing awkward gaps or cramped collisions caused by the shapes of letters.",[]],
  // tracklead
  ["tracklead","Tracking","Also called letter-spacing: the uniform adjustment of horizontal space across an entire word, line, or block of text.",["letter spacing","letter-spacing"]],
  ["tracklead","Positive tracking","Loose / expanded: letters spread farther apart; airy, open, elegant, modern.",["loose tracking","expanded tracking"]],
  ["tracklead","Negative tracking","Tight / condensed: letters pulled closer; dense, solid, heavy, punchy; for large display headings.",["tight tracking","condensed tracking"]],
  ["tracklead","Normal tracking","The font designer's standard spacing optimized for normal reading conditions.",["default tracking"]],
  ["tracklead","Tracking rule of thumb","As type size goes up, tracking should go down; as type size goes down, tracking should go up.",[]],
  ["tracklead","Leading","Pronounced \"led-ing\": the vertical space between consecutive baselines of text; from strips of lead alloy in metal typesetting.",["line spacing"]],
  ["tracklead","Baseline","The invisible horizontal line on which most letters sit (e.g., the bottom of H, m, x).",[]],
  ["tracklead","Descenders","Parts of lowercase letters that dip below the baseline (g, p, y, j, q).",["descender"]],
  ["tracklead","Ascenders","Parts of lowercase letters that extend above the x-height (b, d, h, k, l).",["ascender"]],
  ["tracklead","Doubling","When leading is too tight, the eye struggles to find the start of the next line when sweeping back from right to left.",[]],
  ["tracklead","Measure","Line length; short lines (30 to 45 characters) need tighter leading, long lines (75 to 90+) need looser leading.",["line length"]],
  // csstype
  ["csstype","letter-spacing","The CSS property that controls tracking.",["letter spacing"]],
  ["csstype","line-height","The CSS property that controls leading; best practice is a unitless value such as 1.5.",["line height"]],
  ["csstype","Unitless value","A number written without any unit (e.g., line-height: 1.5); inherited as a pure multiplier of each element's own font size.",["unitless","unitless values"]],
  ["csstype","rem","Use for almost everything by default (font-size, margins/padding, line heights, container widths); preserves accessibility. 1 rem = 16px.",[]],
  ["csstype","em","Use for local component sizing, such as padding inside a button, so it scales with the component's font-size.",[]],
  ["csstype","px (pixel)","The smallest single point of light on a display; an absolute length unit in CSS, 1/96th of an inch.",["px","pixel (css)"]],
  // cgtypes
  ["cgtypes","Computer-generated art","Artwork created with the assistance of computers, software, or algorithms.",["computer generated art"]],
  ["cgtypes","Digital painting","Art created using drawing tablets and software such as Photoshop and Procreate; the stylus acts like a brush or pencil.",[]],
  ["cgtypes","Vector art","Digital graphics made from geometric formulas (points, lines, curves, shapes on a Cartesian plane) rather than pixels; scalable, high quality at any rate.",[]],
  ["cgtypes","3D art","Art created through modeling software; used in architecture, movies, video games; e.g., Blender, Maya, Autodesk 3ds Max.",["3d art","three d art"]],
  ["cgtypes","Algorithmic art","Art generated using mathematical formulas or code.",[]],
  ["cgtypes","Generative art","Artwork generated through automated systems: uses rules, relies on randomness, produces unique results; e.g., fractals, procedural landscapes, AI-generated imagery.",[]],
  // cgcode
  ["cgcode","bpy","The Blender Python module used in the slides to create and animate 3D objects.",["blender python"]],
  ["cgcode","Keyframe","A frame where an object's property (e.g., location or rotation) is recorded; inserted with keyframe_insert.",["keyframes","keyframe_insert"]],
  ["cgcode","Fractal tree","Generative art made by a recursive function that draws a branch, then two smaller branches (angle - 20 and + 20, length x 0.75, depth - 1) until depth is 0.",[]],
  ["cgcode","Sierpinski triangle","Generative art made by repeatedly moving halfway to a randomly chosen triangle vertex (50,000 points).",["sierpiński triangle","sierpinski"]],
  ["cgcode","Procedural landscape","Generative art: random terrain smoothed by averaging neighbors (8 times) and shown with the terrain colormap.",["procedural landscapes"]]
);

/* ===== Lesson 5: Multimedia Art (Multimedia Art slides). Appended; earlier items keep their positions ===== */
window.LESSONS[5] = { name: "Multimedia Art", short: "Lesson 5" };

window.TOPICS.push(
  { id: "mmintro",   lesson: 5, icon: "🎞️", name: "What is Multimedia Art? Media Elements" },
  { id: "mmtypes",   lesson: 5, icon: "🗂️", name: "Types of Multimedia Art" },
  { id: "mmanim",    lesson: 5, icon: "🎬", name: "Animation & Interactive Installations" },
  { id: "mmfilm",    lesson: 5, icon: "🎥", name: "Digital Cinematography & Branding" },
  { id: "mmgraphic", lesson: 5, icon: "🖌️", name: "Graphic Design" },
  { id: "mmweb",     lesson: 5, icon: "🖱️", name: "Web & User Interface Design" },
  { id: "mmgame",    lesson: 5, icon: "🎮", name: "Game Design" },
  { id: "mmapps",    lesson: 5, icon: "📸", name: "Photography, Applications, Advantages & Challenges" }
);

Object.assign(window.NOTES, {

mmintro: {
  must: [
    "Multimedia art combines visual art with non-visual sensory and digital elements (sound, motion, light, and interactive code) to create an immersive, time-based experience.",
    "Multimedia Art = a form of art that combines multiple media elements to create a unified artistic experience.",
    "The 6 media elements: Text, Graphics and Images, Audio, Video, Animation, Interactive content.",
    "Instead of relying on a single medium like painting or sculpture, multimedia art integrates various forms of communication and technology."
  ],
  html: `
<h4>I. Multimedia Art</h4>
<p class="def"><b class="k">Multimedia art</b> combines <b class="k">visual art</b> with <b class="k">non-visual sensory and digital elements</b>, such as <b>sound, motion, light, and interactive code</b>, to create an <b class="k">immersive, time-based experience</b>.</p>
<p>Multimedia Art is a form of art that combines multiple media elements to create a <b class="k">unified artistic experience</b>. Instead of relying on a <b>single medium</b> like painting or sculpture, multimedia art integrates various forms of communication and technology.</p>

<h5>The media elements</h5>
<table class="tbl"><thead><tr><th>Element</th><th>What it does</th><th>Examples</th></tr></thead><tbody>
<tr><td><b class="k">Text</b></td><td>Provides information and context</td><td>Captions, titles, narratives</td></tr>
<tr><td><b class="k">Graphics and Images</b></td><td>Visual elements that communicate ideas</td><td>Digital illustrations, photographs, infographics</td></tr>
<tr><td><b class="k">Audio</b></td><td>Sound enhances engagement</td><td>Music, narration, sound effects</td></tr>
<tr><td><b class="k">Video</b></td><td>Adds movement and storytelling</td><td>Short films, video installation</td></tr>
<tr><td><b class="k">Animation</b></td><td>Creates motion from static images</td><td>2D animation, 3D animation, motion graphics</td></tr>
<tr><td><b class="k">Interactive content</b></td><td>Allows audience participation</td><td>Games, simulations, interactive exhibits</td></tr>
</tbody></table>
<div class="tip"><b>Memory trick:</b> <b>T-G-A-V-A-I</b> = "<b>T</b>he <b>G</b>reat <b>A</b>rtist <b>V</b>isits <b>A</b>n <b>I</b>sland": Text, Graphics, Audio, Video, Animation, Interactive.</div>
<div class="trap"><b>Exam trap:</b> Text gives <b>information and context</b>; Audio gives <b>engagement</b>; Video adds <b>movement and storytelling</b>; Animation makes motion from <b>static images</b>; only Interactive content lets the <b>audience participate</b>.</div>
`},

mmtypes: {
  must: [
    "5 types (slide 2): Interactive Installations, Video Art, Digital Storytelling, Virtual Reality (VR) Art, Augmented Reality (AR) Art.",
    "Interactive Installations react to viewers' movements or actions (example: motion-sensor art displays).",
    "Video Art uses video as the primary artistic medium (example: projected visual storytelling).",
    "Digital Storytelling combines images, text, audio, and video to tell stories (example: interactive web documentaries).",
    "VR Art = immersive experiences created in virtual environments (example: 3D art galleries viewed through VR headsets).",
    "AR Art = digital elements overlaid onto the real world (example: Pokemon GO-inspired artistic exhibits).",
    "Slides 3 and 4 list the fields: Animation, Interactive Installations, Digital Cinematography and Film, Branding and Communication Design, Graphic Design, Web and User Interface Design, Game Design, Photography and Digital Imaging."
  ],
  html: `
<h4>Types of Multimedia Art</h4>
<table class="tbl"><thead><tr><th>Type</th><th>Meaning</th><th>Example</th></tr></thead><tbody>
<tr><td>1. <b class="k">Interactive Installations</b></td><td>Artworks that react to viewers' movements or actions</td><td>Motion-sensor art displays</td></tr>
<tr><td>2. <b class="k">Video Art</b></td><td>Uses video as the primary artistic medium</td><td>Projected visual storytelling</td></tr>
<tr><td>3. <b class="k">Digital Storytelling</b></td><td>Combines images, text, audio, and video to tell stories</td><td>Interactive web documentaries</td></tr>
<tr><td>4. <b class="k">Virtual Reality (VR) Art</b></td><td>Immersive experiences created in virtual environments</td><td>3D art galleries viewed through VR headsets</td></tr>
<tr><td>5. <b class="k">Augmented Reality (AR) Art</b></td><td>Digital elements are overlaid onto the real world</td><td>Pokemon GO-inspired artistic exhibits</td></tr>
</tbody></table>

<h4>Types and Examples of Multimedia Art (fields)</h4>
<p>Multimedia art comes in many forms, which is one reason why the field attracts students with different interests and creative strengths.</p>
<ul>
<li><b class="k">Animation</b>: movement from illustrations, 2D graphics, or 3D models. Seen in animated films, advertisements, explainer videos, and game cinematics.</li>
<li><b class="k">Interactive Installations</b>: artworks that respond to your movement or touch. Example: <b>TeamLab's Borderless</b>, where the environment shifts based on how the audience moves through the space.</li>
<li><b class="k">Digital Cinematography and Film</b>: combines cinematography, editing, sound, and visual effects to tell a story.</li>
<li><b class="k">Branding and Communication Design</b>: uses multimedia techniques to craft compelling messages for brands.</li>
<li><b class="k">Graphic Design</b>: a type of multimedia art that focuses on creating visual communication materials that deliver messages clearly and creatively.</li>
<li><b class="k">Web and User Interface Design</b>: web and UI designers create visually appealing and user-friendly digital experiences.</li>
<li><b class="k">Game Design</b>: combines storytelling, animation, programming, and interactive experiences.</li>
<li><b class="k">Photography and Digital Imaging</b>: uses photography and editing tools to create compelling visuals for media and advertising.</li>
</ul>
<div class="tip"><b>Memory trick (VR vs AR):</b> <b>V</b>R = you are <b>in</b> a <b>V</b>irtual world (headset). <b>A</b>R = digital stuff <b>A</b>dded on top of the real world (Pokemon GO).</div>
<div class="trap"><b>Exam trap:</b> The example for Interactive Installations on slide 2 is <b>motion-sensor art displays</b>; on slide 3 the named example is <b>TeamLab's Borderless</b>. Digital Storytelling = <b>images, text, audio, and video</b> (4 elements).</div>
`},

mmanim: {
  must: [
    "Animation: creating movement from illustrations, 2D graphics, or 3D models; used in animated films, advertisements, explainer videos, and game cinematics.",
    "Slide 5 activity: how to make a character rig in Toon Boom Harmony.",
    "Interactive Installation = an artwork, exhibit, or spatial experience that responds directly to a visitor's presence, movement, touch, or voice.",
    "It creates a dynamic feedback loop between the audience and the art.",
    "Examples shown: Interactive Rain Room (walk through without getting wet), Chris Milk - The Treachery of Sanctuary, and a video clip (Agoda Zen Ryokan)."
  ],
  html: `
<h4>1. Animation</h4>
<p><b class="k">Animation</b> involves creating <b class="k">movement</b> from <b>illustrations, 2D graphics, or 3D models</b>. You see this in animated films, advertisements, explainer videos, and game cinematics.</p>
<ul>
<li>Slide 5 shows a video: <b>"How I make a character rig in Toon Boom Harmony."</b> A <b>character rig</b> is the set-up that lets a drawn or modeled character be moved. <b>Toon Boom Harmony</b> is the 2D animation software shown.</li>
<li>Slide 6 is a video of animation (no text).</li>
</ul>

<h4>2. Interactive Installations</h4>
<p class="def"><b class="k">Interactive installation</b>: an artwork, exhibit, or spatial experience that <b class="k">responds directly to a visitor's presence, movement, touch, or voice</b>, creating a <b class="k">dynamic feedback loop</b> between the audience and the art.</p>
<p>Examples shown on slide 7 (videos):</p>
<ul>
<li><b class="k">Interactive Rain Room</b>: "Walk through without getting wet!"</li>
<li><b>Agoda Zen Ryokan</b> clip (16x9, 10 seconds).</li>
<li><b class="k">Chris Milk - The Treachery of Sanctuary</b>.</li>
<li>Also named on slide 3: <b>TeamLab's Borderless</b>.</li>
</ul>
<div class="tip"><b>Memory trick:</b> Installation = <b>feedback loop</b>. The visitor does something, the art answers, the visitor reacts again. Rain Room = the rain <b>stops</b> where you walk, so you stay dry.</div>
<div class="trap"><b>Exam trap:</b> What triggers an interactive installation: <b>presence, movement, touch, or voice</b> (not just movement).</div>
`},

mmfilm: {
  must: [
    "Digital cinematography = capturing motion pictures using an electronic image sensor rather than photochemical film stock.",
    "Digital Cinematography and Film combines cinematography, editing, sound, and visual effects to tell a story.",
    "Communication design gives a brand its visible voice, combining strategy, typography, color palettes, and imagery.",
    "Its goal: to shape how audiences recognize and emotionally connect with a business."
  ],
  html: `
<h4>3. Digital Cinematography and Film</h4>
<p class="def"><b class="k">Digital cinematography</b> is the process of capturing <b class="k">motion pictures</b> using an <b class="k">electronic image sensor</b> rather than <b class="k">photochemical film stock</b>.</p>
<p>The field combines <b>cinematography, editing, sound, and visual effects</b> to tell a story.</p>

<h4>4. Branding and Communication Design</h4>
<p><b class="k">Communication design</b> gives a brand its <b class="k">visible voice</b>, combining <b>strategy, typography, color palettes, and imagery</b> to shape how audiences recognize and <b>emotionally connect</b> with a business.</p>
<p>Branding and Communication Design uses multimedia techniques to craft compelling messages for brands.</p>
<div class="tip"><b>Memory trick:</b> Digital film = <b>sensor</b> (not film stock). Communication design = brand's <b>voice</b>: <b>S-T-C-I</b> = Strategy, Typography, Color palettes, Imagery.</div>
<div class="trap"><b>Exam trap:</b> The old way used <b>photochemical film stock</b>; digital uses an <b>electronic image sensor</b>.</div>
`},

mmgraphic: {
  must: [
    "Graphic design = the art and practice of planning and creating visual content to communicate ideas, messages, and information through typography, imagery, color, and layout.",
    "Visual elements: line, color, shape, form, texture, space, negative space, typography, and photography.",
    "Design principles: balance, contrast, hierarchy, alignment, repetition, proximity, scale, and proportion.",
    "Tools: Adobe Illustrator, Figma, Adobe InDesign (vector and layout); Adobe Photoshop (image editing).",
    "7 main types: Visual Identity, Marketing & Advertising, Publication, Packaging, User Interface (UI), Motion Graphics, Illustration & Art."
  ],
  html: `
<h4>5. Graphic Design</h4>
<p class="def"><b class="k">Graphic design</b> is the art and practice of planning and creating <b class="k">visual content</b> to communicate ideas, messages, and information through <b>typography, imagery, color, and layout</b>. It combines <b>creative expression</b> with <b>strategic problem-solving</b>.</p>

<h5>Core Elements &amp; Principles</h5>
<ul>
<li><b class="k">Visual Elements</b>: line, color, shape, form, texture, space, negative space, typography, and photography.</li>
<li><b class="k">Design Principles</b>: balance, contrast, hierarchy, alignment, repetition, proximity, scale, and proportion.</li>
</ul>
<h5>Common Tools</h5>
<ul>
<li><b class="k">Vector &amp; Layout Software</b>: Adobe Illustrator, Figma, and Adobe InDesign.</li>
<li><b class="k">Image Editing Software</b>: Adobe Photoshop.</li>
</ul>
<h5>Main Types of Graphic Design</h5>
<table class="tbl"><thead><tr><th>Type</th><th>What it is</th></tr></thead><tbody>
<tr><td><b class="k">Visual Identity Design</b></td><td>Logos, color palettes, and brand guidelines that represent a company's personality</td></tr>
<tr><td><b class="k">Marketing &amp; Advertising Design</b></td><td>Social media graphics, flyers, ads, and email templates used to promote products or services</td></tr>
<tr><td><b class="k">Publication Design</b></td><td>Long-form layouts for books, magazines, and newspapers (print and digital)</td></tr>
<tr><td><b class="k">Packaging Design</b></td><td>Functional and visual product boxes, labels, and containers</td></tr>
<tr><td><b class="k">User Interface (UI) Design</b></td><td>On-screen menus, micro-interactions, and visual layouts for websites and mobile apps (focus on aesthetics, separate from UX usability)</td></tr>
<tr><td><b class="k">Motion Graphics</b></td><td>Animated graphics, kinetic typography, and video effects for film, TV, and the web</td></tr>
<tr><td><b class="k">Illustration &amp; Art</b></td><td>Custom artwork created for commercial use</td></tr>
</tbody></table>
<div class="tip"><b>Memory trick:</b> Elements = the <b>ingredients</b> (line, color, shape...). Principles = the <b>recipe rules</b> (balance, contrast, hierarchy...). Photoshop = <b>images</b>; Illustrator, Figma, InDesign = <b>vector and layout</b>.</div>
<div class="trap"><b>Exam trap:</b> UI design in graphic design focuses on <b>aesthetics</b>, separate from UX <b>usability</b>. Kinetic typography belongs to <b>Motion Graphics</b>.</div>
`},

mmweb: {
  must: [
    "Web design = building and structuring a website: layout, content, navigation, and technical performance.",
    "UI design = designing the visual and interactive elements (buttons, typography, color schemes) that people touch, click, or look at on a screen.",
    "4 core principles: Visual hierarchy, Consistency, Accessibility, Low cognitive load.",
    "UI components: Input controls, Navigational components, Informational elements.",
    "Tools: Figma (collaborative design and prototyping), Sketch (Mac-based vector UI), Adobe XD or Miro (wireframing, user flows, layout mapping)."
  ],
  html: `
<h4>6. Web and User Interface Design</h4>
<p><b class="k">Web design</b> is the complete process of building and structuring a website, including its <b>layout, content, navigation, and technical performance</b>.</p>
<p><b class="k">User Interface (UI) design</b> is the specialized craft of designing the <b>visual and interactive elements</b> (like buttons, typography, and color schemes) that people <b>touch, click, or look at</b> on a screen.</p>

<h5>Core Principles</h5>
<ul>
<li><b class="k">Visual hierarchy</b>: using size, color, and spacing to guide the eye to the most important action first.</li>
<li><b class="k">Consistency</b>: keeping buttons, fonts, and layouts predictable across every page.</li>
<li><b class="k">Accessibility</b>: designing so people with visual, motor, or cognitive disabilities can use the site easily.</li>
<li><b class="k">Low cognitive load</b>: keeping screens clean and simple so users do not get overwhelmed.</li>
</ul>
<h5>Key Components of UI Design</h5>
<ul>
<li><b class="k">Input controls</b>: buttons, text fields, checkboxes, and drop-down menus.</li>
<li><b class="k">Navigational components</b>: search bars, pagination, breadcrumbs, and sidebars.</li>
<li><b class="k">Informational elements</b>: tooltips, progress bars, notification badges, and modals.</li>
</ul>
<h5>Common Design Tools</h5>
<ul>
<li><b class="k">Figma</b> for collaborative interface design and prototyping.</li>
<li><b class="k">Sketch</b> for Mac-based vector UI work.</li>
<li><b class="k">Adobe XD</b> or <b class="k">Miro</b> for wireframing, user flows, and layout mapping.</li>
</ul>
<p>Slide 13 also shows a video: "Best Website Designs in 2026 | Discover Website Design Trends."</p>
<div class="tip"><b>Memory trick:</b> <b>V-C-A-L</b> = "<b>V</b>ery <b>C</b>lean <b>A</b>nd <b>L</b>ight": Visual hierarchy, Consistency, Accessibility, Low cognitive load. Input = you <b>do</b>; Navigation = you <b>go</b>; Informational = you are <b>told</b>.</div>
<div class="trap"><b>Exam trap:</b> Breadcrumbs and pagination are <b>navigational</b>, not input. Tooltips, progress bars, badges, and modals are <b>informational</b>. Sketch is for <b>Mac</b>.</div>
`},

mmgame: {
  must: [
    "Game design = the blueprinting and creative process of shaping the rules, systems, mechanics, and player experience of a game.",
    "5 specializations: Level, Systems, Narrative, UI/UX, and Technical Designers.",
    "Game design process (5 steps): Concept & Vision, Design Documentation (GDD), Prototyping, Playtesting & Iteration, Production & Polish.",
    "GDD = Game Design Document, the blueprint of the game.",
    "Prototyping = quick, low-fidelity tests (paper, cards, or graybox levels) to check if the core loop is fun."
  ],
  html: `
<h4>7. Game Design</h4>
<p class="def"><b class="k">Game design</b> is the <b>blueprinting and creative process</b> of shaping the <b class="k">rules, systems, mechanics, and player experience</b> of a game.</p>

<h5>Common Design Specializations</h5>
<p>(The slide says: according to discussions among developers on Reddit, game design is split into distinct focus areas.)</p>
<ol type="a">
<li><b class="k">Level Designers</b>: build space layouts, pacing, encounters, and flow.</li>
<li><b class="k">Systems Designers</b>: design and balance core rules, economies, stats, and interlocking systems.</li>
<li><b class="k">Narrative Designers</b>: integrate storytelling directly into gameplay and player choices.</li>
<li><b class="k">UI/UX Designers</b>: craft the menus, HUDs, and overall user interaction clarity.</li>
<li><b class="k">Technical Designers</b>: bridge design intent with scripting and game engine implementation.</li>
</ol>

<h5>The Game Design Process</h5>
<ol type="a">
<li><b class="k">Concept &amp; Vision</b>: brainstorming the hook, genre, and core pillar of the experience.</li>
<li><b class="k">Design Documentation</b>: outlining the blueprint in a <b>Game Design Document (GDD)</b>.</li>
<li><b class="k">Prototyping</b>: building quick, low-fidelity tests (using paper, cards, or graybox levels) to check if the <b>core loop</b> is fun.</li>
<li><b class="k">Playtesting &amp; Iteration</b>: watching real players interact with the game, gathering feedback, and tweaking values.</li>
<li><b class="k">Production &amp; Polish</b>: collaborating with artists, programmers, and sound designers to bring the full experience to life.</li>
</ol>
<p>Slide 15 also shows a video: "Everything You Need To Start Making Games (As A Beginner)."</p>
<div class="tip"><b>Memory trick (process):</b> <b>C-D-P-P-P</b> = "<b>C</b>ool <b>D</b>evs <b>P</b>lan, <b>P</b>lay, <b>P</b>olish": Concept, Documentation, Prototyping, Playtesting, Production. Designers: <b>L-S-N-U-T</b> (Level, Systems, Narrative, UI/UX, Technical).</div>
<div class="trap"><b>Exam trap:</b> Level = <b>space and pacing</b>; Systems = <b>rules and economies</b>; Narrative = <b>story in gameplay</b>; UI/UX = <b>menus and HUDs</b>; Technical = <b>scripting and engine</b>. Prototypes are <b>low-fidelity</b>.</div>
`},

mmapps: {
  must: [
    "Photography and Digital Imaging: uses photography and editing tools to create compelling visuals for media and advertising (slide 16 video: Fruit Juice Photo Manipulation Effect Photoshop Tutorial).",
    "4 applications: Entertainment, Education, Advertising, Museums and Galleries.",
    "5 advantages: Highly engaging, Immersive experiences, Encourages creativity, Reaches wider audiences, Supports multiple learning styles.",
    "4 challenges: Requires technical skills, Equipment may be expensive, Software compatibility issues, Maintenance and updates needed.",
    "Activity (slide 18): get the kind of art being used in the animation shown (a Japan big-screen cat)."
  ],
  html: `
<h4>8. Photography and Digital Imaging</h4>
<p>This field uses <b class="k">photography and editing tools</b> to create compelling visuals for <b>media and advertising</b>. Slide 16 shows a video: "Fruit Juice Photo Manipulation Effect Photoshop Tutorial" (photo manipulation in Photoshop).</p>

<h4>Applications of Multimedia Art</h4>
<ol>
<li><b class="k">Entertainment</b>: movies, video games, music videos.</li>
<li><b class="k">Education</b>: interactive learning materials, educational simulations.</li>
<li><b class="k">Advertising</b>: digital campaigns, product presentations.</li>
<li><b class="k">Museums and Galleries</b>: interactive exhibitions, virtual tours.</li>
</ol>

<h4>Advantages of Multimedia Art</h4>
<ol>
<li><b class="k">Highly engaging</b></li>
<li><b class="k">Immersive experiences</b></li>
<li><b class="k">Encourages creativity</b></li>
<li><b class="k">Reaches wider audiences</b></li>
<li><b class="k">Supports multiple learning styles</b></li>
</ol>

<h4>Challenges of Multimedia Art</h4>
<ol>
<li><b class="k">Requires technical skills</b></li>
<li><b class="k">Equipment may be expensive</b></li>
<li><b class="k">Software compatibility issues</b></li>
<li><b class="k">Maintenance and updates needed</b></li>
</ol>

<h5>Activity</h5>
<p>Get the <b>kind of art</b> being used in the animation shown (the clip is a <b>Japan big-screen cat</b>, a Google search result on the slide). Think: it is a 3D-looking animation on a big screen, so it combines <b>animation</b> with large-scale <b>video display</b>.</p>
<div class="tip"><b>Memory trick:</b> Applications <b>E-E-A-M</b> = Entertainment, Education, Advertising, Museums. Advantages = 5 (engaging, immersive, creativity, wider audiences, learning styles). Challenges = 4 (skills, expensive equipment, compatibility, maintenance).</div>
<div class="trap"><b>Exam trap:</b> "Reaches wider audiences" and "Supports multiple learning styles" are <b>advantages</b>; "Software compatibility issues" and "Maintenance and updates needed" are <b>challenges</b>. Virtual tours belong to <b>Museums and Galleries</b>; simulations to <b>Education</b>.</div>
`}

});

/* Glossary / flashcard terms for Lesson 5 (appended) */
window.FACTS.push(
  // mmintro
  ["mmintro","Multimedia art","Combines visual art with non-visual sensory and digital elements (sound, motion, light, interactive code) to create an immersive, time-based experience; a form of art that combines multiple media elements into a unified artistic experience.",["multimedia art","multimedia"]],
  ["mmintro","Text (media element)","Provides information and context. Examples: captions, titles, narratives.",["text"]],
  ["mmintro","Graphics and Images","Visual elements that communicate ideas. Examples: digital illustrations, photographs, infographics.",["graphics and images","graphics","images"]],
  ["mmintro","Audio","Sound enhances engagement. Examples: music, narration, sound effects.",["audio"]],
  ["mmintro","Video","Adds movement and storytelling. Examples: short films, video installation.",["video"]],
  ["mmintro","Animation (media element)","Creates motion from static images. Examples: 2D animation, 3D animation, motion graphics.",["animation"]],
  ["mmintro","Interactive content","Allows audience participation. Examples: games, simulations, interactive exhibits.",["interactive"]],
  // mmtypes
  ["mmtypes","Interactive Installations","Artworks that react to viewers' movements or actions (example: motion-sensor art displays).",["interactive installation"]],
  ["mmtypes","Video Art","Uses video as the primary artistic medium (example: projected visual storytelling).",["video art"]],
  ["mmtypes","Digital Storytelling","Combines images, text, audio, and video to tell stories (example: interactive web documentaries).",["digital storytelling"]],
  ["mmtypes","Virtual Reality (VR) Art","Immersive experiences created in virtual environments (example: 3D art galleries viewed through VR headsets).",["vr art","virtual reality art","virtual reality","vr"]],
  ["mmtypes","Augmented Reality (AR) Art","Digital elements are overlaid onto the real world (example: Pokemon GO-inspired artistic exhibits).",["ar art","augmented reality art","augmented reality","ar"]],
  // mmanim
  ["mmanim","Animation (field)","Creating movement from illustrations, 2D graphics, or 3D models; used in animated films, advertisements, explainer videos, and game cinematics.",[]],
  ["mmanim","Interactive installation","An artwork, exhibit, or spatial experience that responds directly to a visitor's presence, movement, touch, or voice, creating a dynamic feedback loop between audience and art.",["interactive installations"]],
  ["mmanim","TeamLab Borderless","Example of an interactive installation where the environment shifts based on how the audience moves through the space.",["teamlab's borderless","teamlab","borderless"]],
  ["mmanim","Interactive Rain Room","Interactive installation example: walk through without getting wet.",["rain room"]],
  ["mmanim","The Treachery of Sanctuary","Interactive installation by Chris Milk shown in the slides.",["chris milk"]],
  ["mmanim","Toon Boom Harmony","2D animation software shown in the slides for making a character rig.",["toon boom"]],
  // mmfilm
  ["mmfilm","Digital cinematography","Capturing motion pictures using an electronic image sensor rather than photochemical film stock.",["digital cinematography and film"]],
  ["mmfilm","Photochemical film stock","The traditional film that digital cinematography replaces with an electronic image sensor.",["film stock"]],
  ["mmfilm","Communication design","Gives a brand its visible voice, combining strategy, typography, color palettes, and imagery to shape how audiences recognize and emotionally connect with a business.",["branding and communication design","branding"]],
  // mmgraphic
  ["mmgraphic","Graphic design","The art and practice of planning and creating visual content to communicate ideas, messages, and information through typography, imagery, color, and layout.",[]],
  ["mmgraphic","Visual elements (graphic design)","Line, color, shape, form, texture, space, negative space, typography, and photography.",["visual elements"]],
  ["mmgraphic","Design principles","Balance, contrast, hierarchy, alignment, repetition, proximity, scale, and proportion.",["design principle"]],
  ["mmgraphic","Vector & layout software","Adobe Illustrator, Figma, and Adobe InDesign.",["adobe illustrator","adobe indesign","indesign","illustrator"]],
  ["mmgraphic","Image editing software","Adobe Photoshop.",["adobe photoshop","photoshop"]],
  ["mmgraphic","Visual Identity Design","Logos, color palettes, and brand guidelines that represent a company's personality.",["visual identity"]],
  ["mmgraphic","Marketing & Advertising Design","Social media graphics, flyers, ads, and email templates used to promote products or services.",["marketing and advertising design"]],
  ["mmgraphic","Publication Design","Long-form layouts for books, magazines, and newspapers (print and digital).",[]],
  ["mmgraphic","Packaging Design","Functional and visual product boxes, labels, and containers.",[]],
  ["mmgraphic","User Interface (UI) Design (graphic design)","On-screen menus, micro-interactions, and visual layouts for websites and mobile apps (aesthetics, separate from UX usability).",[]],
  ["mmgraphic","Motion Graphics","Animated graphics, kinetic typography, and video effects for film, TV, and the web.",["motion graphic"]],
  ["mmgraphic","Illustration & Art","Custom artwork created for commercial use.",["illustration and art"]],
  // mmweb
  ["mmweb","Web design","The complete process of building and structuring a website, including its layout, content, navigation, and technical performance.",[]],
  ["mmweb","User Interface (UI) design","The specialized craft of designing the visual and interactive elements (buttons, typography, color schemes) that people touch, click, or look at on a screen.",["ui design","user interface design"]],
  ["mmweb","Visual hierarchy","Using size, color, and spacing to guide the eye to the most important action first.",[]],
  ["mmweb","Consistency","Keeping buttons, fonts, and layouts predictable across every page.",[]],
  ["mmweb","Accessibility","Designing so people with visual, motor, or cognitive disabilities can use the site easily.",[]],
  ["mmweb","Low cognitive load","Keeping screens clean and simple so users do not get overwhelmed.",[]],
  ["mmweb","Input controls","Buttons, text fields, checkboxes, and drop-down menus.",["input control"]],
  ["mmweb","Navigational components","Search bars, pagination, breadcrumbs, and sidebars.",["navigational component","navigation components"]],
  ["mmweb","Informational elements","Tooltips, progress bars, notification badges, and modals.",["informational element"]],
  ["mmweb","Figma","Tool for collaborative interface design and prototyping.",[]],
  ["mmweb","Sketch","Tool for Mac-based vector UI work.",[]],
  ["mmweb","Adobe XD / Miro","Tools for wireframing, user flows, and layout mapping.",["adobe xd","miro","xd"]],
  // mmgame
  ["mmgame","Game design","The blueprinting and creative process of shaping the rules, systems, mechanics, and player experience of a game.",[]],
  ["mmgame","Level Designers","Build space layouts, pacing, encounters, and flow.",["level designer"]],
  ["mmgame","Systems Designers","Design and balance core rules, economies, stats, and interlocking systems.",["systems designer","system designers"]],
  ["mmgame","Narrative Designers","Integrate storytelling directly into gameplay and player choices.",["narrative designer"]],
  ["mmgame","UI/UX Designers","Craft the menus, HUDs, and overall user interaction clarity.",["ui/ux designer","ui ux designers"]],
  ["mmgame","Technical Designers","Bridge design intent with scripting and game engine implementation.",["technical designer"]],
  ["mmgame","Concept & Vision","First step of the game design process: brainstorming the hook, genre, and core pillar of the experience.",["concept and vision"]],
  ["mmgame","Game Design Document (GDD)","The blueprint of the game, written in the Design Documentation step.",["gdd","design documentation"]],
  ["mmgame","Prototyping","Building quick, low-fidelity tests (paper, cards, or graybox levels) to check if the core loop is fun.",["prototype"]],
  ["mmgame","Playtesting & Iteration","Watching real players interact with the game, gathering feedback, and tweaking values.",["playtesting and iteration","playtesting"]],
  ["mmgame","Production & Polish","Collaborating with artists, programmers, and sound designers to bring the full experience to life.",["production and polish"]],
  // mmapps
  ["mmapps","Photography and Digital Imaging","Uses photography and editing tools to create compelling visuals for media and advertising.",[]],
  ["mmapps","Applications of multimedia art","Entertainment, Education, Advertising, Museums and Galleries.",["applications"]],
  ["mmapps","Advantages of multimedia art","Highly engaging; immersive experiences; encourages creativity; reaches wider audiences; supports multiple learning styles.",["advantages"]],
  ["mmapps","Challenges of multimedia art","Requires technical skills; equipment may be expensive; software compatibility issues; maintenance and updates needed.",["challenges"]]
);
