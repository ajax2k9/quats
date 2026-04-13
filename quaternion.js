class quaternion {
    constructor(roll, pitch, yaw) {
        this.yaw = yaw
        this.pitch = pitch
        this.roll = roll
        this.from_rpy(roll, pitch, yaw)
    }

    print(){
        console.log("w:" + this.w + " x:"+this.x  + " y:"+this.y  + " z:"+this.z )
    }

    from_rpy(roll, pitch, yaw){
        let sy = sin(yaw/2)
        let cy = cos(yaw/2)
        let sp = sin(pitch/2)
        let cp = cos(pitch/2)
        let sr = sin(roll/2)
        let cr = cos(roll/2)

        this.w = cr*cp*cy + sr*sp*sy
        this.x = sr*cp*cy - cr*sp*sy
        this.y = cr*sp*cy + sr*cp*sy
        this.z = cr*cp*sy - sr*sp*cy
    }

    mag(){
        return sqrt(this.w*this.w + this.x * this.x + this.y*this.y + this.z*this.z)
    }

    normalize(){
        let m = this.mag()
        this.w/=m
        this.x/=m
        this.y/=m
        this.z/=m
    }

    addEuler(roll,pitch,yaw){
        let q2 = new quaternion(roll,pitch,yaw)
        
        let a1 = this.w
        let b1 = this.x
        let c1 = this.y
        let d1 = this.z
        
        let a2 = q2.w
        let b2 = q2.x
        let c2 = q2.y
        let d2 = q2.z

        this.w = a1*a2 - b1*b2 - c1*c2 + d1*d2
        this.x = a1*b2 + b1*a2 + c1*d2 - d1*c2
        this.y = a1*c2 - b1*d2 + c1*a2 + d1*b2
        this.z = a1*d2 + b1*c2 - c1*b2 + d1*a2
        this.normalize()
    }

    to_rpy(){
        let roll = atan2(2*(this.w*this.x + this.y*this.z),1-2*(this.x*this.x + this.y*this.y))
        let pitch = -90 + 2 * atan2(sqrt(1 + 2*(this.w*this.y-this.x*this.z)),sqrt(1-2*(this.w*this.y-this.x*this.z)))
        let yaw = atan2(2*(this.w*this.z + this.x*this.y),1-2*(this.y*this.y + this.z*this.z))

        return new Eulers(roll,pitch,yaw)
    }
}

class Eulers{
    constructor(r,p,y){
        this.roll = r
        this.pitch = p
        this.yaw = y
    }

    print(){
        console.log("roll:"+this.roll +" pitch:"+this.pitch  +" yaw:"+this.yaw)
    }
}