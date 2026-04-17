
class Arrow{
    constructor(roll,pitch,yaw,length,_color){
        this.e = new Eulers(roll,pitch,yaw)
        this.az = yaw
        this.el = pitch
        this.length = length
        this.c = _color
        
        this.p2 = cartesian.from_azel(this.az,this.el,this.length)
        this.points = [];
    }




    drawPoints(){
        let q1 = quaternion.from_rpy(this.e.yaw,this.e.pitch,this.e.roll)
        let pts = []
        this.points.forEach(p=>{
            let q2 = quaternion.from_azel(p[0],p[1])
            let azel = quaternion.multiply(q1,q2).to_azel()
            console.log (round(azel[0],4))
            let pt = cartesian.from_azel(azel[0],azel[1],this.length)
            pts.push(pt)

            push()
                translate(pt.x,pt.y,pt.z)
                sphere(2)
            pop()
        })
        if(pts.length == 4){

        
        quad(pts[0].x,pts[0].y,pts[0].z,
            pts[1].x,pts[1].y,pts[1].z,
            pts[2].x,pts[2].y,pts[2].z,
            pts[3].x,pts[3].y,pts[3].z
        )
    }
    }

    rotate(roll,pitch,yaw){
        this.e = new Eulers(roll,pitch,yaw)
        this.az = this.e.yaw
        this.el = this.e.pitch
    }

    draw(){
        strokeWeight(3)
        stroke(this.c)
        let p1 = createVector(0,0,0)
        
        this.p2 =cartesian.from_azel(this.az,this.el,this.length)

        line(p1.x,p1.y,p1.z,this.p2.x,this.p2.y,this.p2.z)
        this.drawPoints()
        // push()
        // translate(this.p2.x,this.p2.z,this.p2.y)
        //  rotate(-this.az,createVector(0,1,0))
        //  rotate(3*PI/2-this.el,createVector(0,0,1))
        // cone(5,10)
        // pop()
    }
}