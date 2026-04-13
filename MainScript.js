
function setup(){angleMode(DEGREES)
    let q = new quaternion(0,80,0)
    q.addEuler(0,-20,0)
    let angs = q.to_rpy()
    angs.print()
}

function draw(){

}



