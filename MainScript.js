let axisX;
let axisY;
let axisZ;
let arrows = [];
let des_ang = [0,45,90,45,0,-45,-90,-45];
let r_frame = 0;
let p_frame = 0;
let y_frame = 0;
let r = 0;
let p = 0;
let y = 0;
let ang_s = 20;
function setup(){
     createCanvas(400, 400, WEBGL);
    axisX = new Arrow(0,0,0,100,color(255,0,0))
    
}


function draw(){
    // y +=(des_ang[y_frame] - y)/10
    // p +=(des_ang[p_frame] - p)/10
    p = PI/4 * sin(frameCount/30)

    background(200)
    orbitControl()
    lights()
    axisX.draw()
    //axisX.rot_quat(r,p,y)
    axisX.el = p
    fill(200,255,255,100)
    stroke(100,100,255,50)
    strokeWeight(1)
    sphere(80)
    
    // if(frameCount %120 == 0){
    //     y_frame += 1
    //     y_frame %= des_ang.length
    // }

    // if((frameCount+40) % 120 == 0){
    //     p_frame += 1
    //     p_frame %= des_ang.length
        
    // }
}



