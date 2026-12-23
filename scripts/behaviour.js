let game_design = document.getElementById("game_design");
let anim_2d = document.getElementById("2d_anim");
let char_design = document.getElementById("char_design");
let concept_art = document.getElementById("concept_art");
let art_3d = document.getElementById("3d_art");
let anim_3d = document.getElementById("3d_animations");

game_design.addEventListener('click', function(){
    document.getElementById("test").textContent = "Game design!";
})
anim_2d.addEventListener('click', function(){
    document.getElementById("test").textContent = "2D animation!" ;
})
char_design.addEventListener('click', function(){
    document.getElementById("test").textContent = "Character Design!";
})
concept_art.addEventListener('click', function(){
    document.getElementById("test").textContent = "Concept Art Design";
})
art_3d.addEventListener('click', function(){
    document.getElementById("test").textContent = "Art 3D";
})
anim_2d.addEventListener('click', function(){
    document.getElementById("test").textContent = "Animation 2D";
})





