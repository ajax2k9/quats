let axisX;
let axisY;
let axisZ;
let arrow;
let des_ang = [0,45,90,45,0,-45,-90,-45];
let r_frame = 0;
let p_frame = 0;
let y_frame = 0;
let r = 0.0;
let p = 0.0;
let y = 0;
let ang_s = 20;
function setup(){
     createCanvas(400, 400, WEBGL);
    arrow = new Arrow(0,PI/4,0,100,color(255,255,0))

    arrow.points.push([-0.3,-0.3])
    arrow.points.push([-0.3,0.3])
    arrow.points.push([0.3,0.3])
    arrow.points.push([0.3,-0.3])
    axisX = new Arrow(0,0,0,100,color(255,0,0))
    axisY = new Arrow(0,0,PI/2,100,color(0,255,0))
    axisZ = new Arrow(0,PI/2,0,100,color(0,0,255))
    
}


function draw(){
    r+=(des_ang[r_frame]*PI/180-r)/20
    p+=(des_ang[p_frame]*PI/180-p)/20
    y+=(des_ang[y_frame]*PI/180-y)/20
    background(200)
    orbitControl()
    lights()
    axisX.draw()
    axisY.draw()
    axisZ.draw()
    arrow.draw()
    arrow.rotate(r,p,y)
    
    fill(200,255,255,100)
    stroke(100,100,255,50)
    strokeWeight(1)
    sphere(80)
    
    if(frameCount %120 == 0){
        y_frame += 1
        y_frame %= des_ang.length
    }

    if((frameCount+40) % 120 == 0){
        p_frame += 1
        p_frame %= des_ang.length    
    }

    if((frameCount+80) % 120 == 0){
        r_frame += 1
        r_frame %= des_ang.length    
    }
}



