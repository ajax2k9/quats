
class Arrow{
    constructor(roll,pitch,yaw,length,_color){
        this.e = new Eulers(roll,pitch,yaw)
        let azel = this.e.to_azel()
        this.az = azel[0]
        this.el = azel[1]
        this.length = length
        this.c = _color
        
        this.p2 = cartesian.from_azel(this.az,this.el,this.length)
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
            let q2 = quaternion.from_azel(p[0],p[1])
            let azel = quaternion.multiply(q,q2).to_azel()
            let pt = cartesian.from_azel(azel[0],azel[1],this.length)

            push()
                translate(pt.x,pt.y,pt.z)
                sphere(2)
            pop()
        })
    }

    rotate(roll,pitch,yaw){
        let e = new Eulers(roll,pitch,yaw)
        let azel = e.to_azel()
        this.az = azel[0]
        this.el = azel[1]

        // this.drawPoints(q1)
    }

    draw(){
        strokeWeight(3)
        stroke(this.c)
        let p1 = createVector(0,0,0)
        
        this.p2 =cartesian.from_azel(this.az,this.el,this.length)

        line(p1.x,p1.y,p1.z,this.p2.x,this.p2.z,this.p2.y)

        push()
        translate(this.p2.x,this.p2.z,this.p2.y)
         rotate(-this.az,createVector(0,1,0))
         rotate(3*PI/2-this.el,createVector(0,0,1))
        cone(5,10)
        pop()
    }
}