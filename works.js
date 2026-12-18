/* =========================================================
   MV ENTERPRISES - YOUR WORKS LIST
   =========================================================
   HOW TO ADD A PHOTO OR VIDEO
   1. Put the file inside the "images" folder.
   2. Add one line below (copy any line and change it).

   cat   = category. Must be written EXACTLY as one of these:
           Truss | Gate | Grill | Art Work (Set Work) | Furniture | Stair | Hand Rails
   title = a short name (you can leave it as "")
   type  = "image" for photos, "video" for videos
   src   = the file name, like "images/gate-1.jpg"
   poster = (videos only) a small picture shown before the video plays
   (Use small letters and no spaces in file names.)
   ========================================================= */

window.WORKS = [
  {cat:"Truss", title:"Metal roofing sheet on terrace", type:"image", src:"images/truss-1.jpg"},
  {cat:"Truss", title:"Hip roof, metal sheet", type:"image", src:"images/truss-2.jpg"},
  {cat:"Truss", title:"Steel porch roof", type:"image", src:"images/truss-3.jpg"},
  {cat:"Truss", title:"Tile roof with steel posts", type:"image", src:"images/truss-4.jpg"},
  {cat:"Truss", title:"Hip roof, aerial view", type:"image", src:"images/truss-5.jpg"},
  {cat:"Truss", title:"Tile roof and terrace work", type:"video", src:"images/truss-v1.mp4", poster:"images/truss-v1.jpg"},
  {cat:"Grill", title:"Green grill enclosure with canopy", type:"image", src:"images/grill-1.jpg"},
  {cat:"Grill", title:"Gas cylinder safety cage", type:"image", src:"images/grill-2.jpg"},
  {cat:"Grill", title:"Steel mesh rack frame", type:"image", src:"images/grill-3.jpg"},
  {cat:"Grill", title:"Steel frame and glass enclosure", type:"video", src:"images/grill-v1.mp4", poster:"images/grill-v1.jpg"},
  {cat:"Grill", title:"Steel mesh cover", type:"video", src:"images/grill-v2.mp4", poster:"images/grill-v2.jpg"},
  {cat:"Art Work (Set Work)", title:"Modern facade with wood finish", type:"image", src:"images/art-1.jpg"},
  {cat:"Art Work (Set Work)", title:"Cladding wall with window", type:"image", src:"images/art-2.jpg"},
  {cat:"Art Work (Set Work)", title:"Red set cabin", type:"image", src:"images/art-3.jpg"},
  {cat:"Art Work (Set Work)", title:"Wall art and console table", type:"video", src:"images/art-v1.mp4", poster:"images/art-v1.jpg"},
  {cat:"Art Work (Set Work)", title:"Orange set cabin", type:"video", src:"images/art-v2.mp4", poster:"images/art-v2.jpg"},
  {cat:"Furniture", title:"Steel frame table", type:"image", src:"images/furniture-1.jpg"},
  {cat:"Furniture", title:"Steel shelf and display frame", type:"image", src:"images/furniture-2.jpg"},
  {cat:"Hand Rails", title:"White steel railing, viewing deck", type:"image", src:"images/rail-1.jpg"},
  // Add new works above this line. Copy any line above and change it.
];
