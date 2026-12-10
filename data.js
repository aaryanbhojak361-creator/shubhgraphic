/* ============ EDIT ME ============ */
const CONFIG={photo:"images/shubh.jpg",email:"shubhsahu915@gmail.com",instagram:"",linkedin:"",whatsapp:"919769952212"}; // photo e.g. "images/shubh.jpg" (portrait, 4:5 works best) // e.g. email:"you@example.com", instagram:"https://instagram.com/yourid"
const CATEGORIES=["CorelDRAW","Photoshop","Illustrator","InDesign"];
// img  = main (cover) picture, e.g. "images/corel/01.jpg"  (leave "" for a placeholder)
// more = extra/sub photos of the same project, e.g. ["images/corel/01-a.jpg","images/corel/01-b.jpg"]
// cat  = must match one of the CATEGORIES above exactly
const PROJECTS=[
 {title:"Branding",cat:"CorelDRAW",img:"images/coreldraw-branding-1.jpg",more:["images/coreldraw-branding-2.jpg"],ratio:"1/1",desc:""},
 {title:"Menu Card",cat:"CorelDRAW",img:"images/coreldraw-menu-card-design-1.jpg",more:["images/coreldraw-menu-card-design-2.jpg"],ratio:"3/4",desc:""},
 {title:"Pamphlet design",cat:"CorelDRAW",img:"images/coreldraw-pamphlet-design-1.jpg",more:["images/coreldraw-pamphlet-design-2.jpg"],ratio:"4/3",desc:""},
 {title:"Pamphlet design 2",cat:"CorelDRAW",img:"images/coreldraw-pamphlet-design-2-1.jpg",more:["images/coreldraw-pamphlet-design-2-2.jpg"],ratio:"4/5",desc:""},
 {title:"Product Packaging",cat:"CorelDRAW",img:"images/coreldraw-product-packaging-1.jpg",more:["images/coreldraw-product-packaging-2.jpg","images/coreldraw-product-packaging-3.jpg"],ratio:"2/3",desc:""},
 {title:"Ticket Design",cat:"CorelDRAW",img:"images/coreldraw-ticket-design-1.jpg",more:["images/coreldraw-ticket-design-2.jpg"],ratio:"16/10",desc:""},
 {title:"Tracing",cat:"CorelDRAW",img:"images/coreldraw-tracing-1.jpg",more:[],ratio:"1/1.2",desc:""},
 {title:"Blood Effect",cat:"Photoshop",img:"images/photoshop-blood-effect-1.jpg",more:[],ratio:"1/1",desc:""},
 {title:"Comic Effect",cat:"Photoshop",img:"images/photoshop-comic-effect-1.jpg",more:[],ratio:"3/4",desc:""},
 {title:"Double Exposure",cat:"Photoshop",img:"images/photoshop-double-exposure-1.jpg",more:[],ratio:"4/3",desc:""},
 {title:"Glow Effect",cat:"Photoshop",img:"images/photoshop-glow-effect-1.jpg",more:["images/photoshop-glow-effect-2.jpg"],ratio:"4/5",desc:""},
 {title:"Lace Effect",cat:"Photoshop",img:"images/photoshop-lace-effect-1.jpg",more:[],ratio:"2/3",desc:""},
 {title:"Light Effect",cat:"Photoshop",img:"images/photoshop-light-effect-1.jpg",more:[],ratio:"16/10",desc:""},
 {title:"Oil Paint Effect",cat:"Photoshop",img:"images/photoshop-oil-paint-effect-1.jpg",more:[],ratio:"1/1.2",desc:""},
 {title:"Popup Effect",cat:"Photoshop",img:"images/photoshop-pop-up-effect-1.jpg",more:[],ratio:"1/1",desc:""},
 {title:"Poster Design",cat:"Photoshop",img:"images/photoshop-poster-design-1.jpg",more:["images/photoshop-poster-design-2.jpg","images/photoshop-poster-design-3.jpg"],ratio:"3/4",desc:""},
 {title:"Shine Effect",cat:"Photoshop",img:"images/photoshop-shine-effect-1.jpg",more:[],ratio:"4/3",desc:""},
 {title:"Snow Effect",cat:"Photoshop",img:"images/photoshop-snow-effect-1.jpg",more:[],ratio:"4/5",desc:""},
 {title:"Taxt Wrapping",cat:"Photoshop",img:"images/photoshop-text-wrapping-1.jpg",more:[],ratio:"2/3",desc:""},
 {title:"Thermal Effect",cat:"Photoshop",img:"images/photoshop-thermal-effect-1.jpg",more:[],ratio:"16/10",desc:""},
 {title:"Vanishing Effect",cat:"Photoshop",img:"images/photoshop-vanishing-effect-1.jpg",more:["images/photoshop-vanishing-effect-2.jpg"],ratio:"1/1.2",desc:""},
 {title:"Briefcase",cat:"Illustrator",img:"images/illustrator-briefcase-1.jpg",more:[],ratio:"1/1",desc:""},
 {title:"Bamboo",cat:"Illustrator",img:"images/illustrator-bamboo-1.jpg",more:[],ratio:"3/4",desc:""},
 {title:"Leaf Lettering",cat:"Illustrator",img:"images/illustrator-leaf-lettering-1.jpg",more:[],ratio:"4/3",desc:""},
 {title:"Santa Hat",cat:"Illustrator",img:"images/illustrator-santa-hat-1.jpg",more:[],ratio:"4/5",desc:""},
 {title:"Magazine Cover",cat:"InDesign",img:"images/indesign-magazine-cover-1.jpg",more:[],ratio:"2/3",desc:""},
 {title:"Newspaper Design",cat:"InDesign",img:"images/indesign-newspaper-design-1.jpg",more:[],ratio:"16/10",desc:""}
];
const SKILLS=[["CorelDRAW","Cd","#C7FF4A","Vector layouts, logos and print-ready artwork."],["Adobe Photoshop","Ps","#B9A5FF","Photo editing, compositing and digital creatives."],["Adobe Illustrator","Ai","#FFD27A","Logos, icons and vector illustration."],["Adobe InDesign","Id","#FF9EC4","Pamphlets, layouts and editorial pages."],["Canva","Cv","#8EE3F5","Quick social media designs and templates."],["VN Video Editor","VN","#C7FF4A","Simple video edits and motion for social."]];
/* ================================= */