

class Arrow{
    constructor(roll,pitch,yaw,length,_color){
        this.e = new Eulers(roll,pitch,yaw)
        let azel = this.e.to_azel()
        this.o_az = azel[0]
        this.o_el = azel[1]
        this.az = azel[0]
        this.el = azel[1]
        this.length = length
        this.c = _color
        
        this.p2 = p5.Vector.fromAngles(this.el,this.az,this.length)
        this.points = [];
        this.createPoints()
    }

    createPoints(){
        this.points.push([10,0])
        // this.points.push([20,-20])
        // this.points.push([20,20])
        // this.points.push([-20,20])
    }


    drawPoints(q){
        this.points.forEach(p=>{
            let q2 = new quaternion(0,0,0,0)
            let q3 = new quaternion(0,0,0,0)
            q2.from_azel(p[0],p[1])
            q3.multiply(q,q2)
            let azel = q3.to_azel()
            let pt = p5.Vector.fromAngles(azel[1],azel[0],this.length)

            push()
                translate(pt.x,pt.y,pt.z)
                sphere(2)
            pop()
        })
    }

    rot_quat(roll,pitch,yaw){
        let q1 = new quaternion(0,0,0,0)
        q1.from_rpy(roll,pitch,yaw)
        let azel = q1.to_azel()
        this.az = azel[0]
        this.el = azel[1]

        this.drawPoints(q1)
    }

    draw(){
        strokeWeight(3)
        stroke(this.c)
        let p1 = createVector(0,0,0)
        
        this.p2 = p5.Vector.fromAngles(this.el,this.az,this.length)

        line(p1.x,p1.y,p1.z,this.p2.x,this.p2.y,this.p2.z)

        push()
        translate(this.p2.x,this.p2.y,this.p2.z)
         rotate(0,createVector(0,1,0))
         rotate(PI-this.el,createVector(1,0,0))
        cone(5,10)
        pop()
    }
}