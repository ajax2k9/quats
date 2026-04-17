class quaternion {
    constructor(w, x, y,z) {
        this.w = w
        this.x = x
        this.y = y
        this.z = z
    }

    print(){
        console.log("w:" + this.w + " x:"+this.x  + " y:"+this.y  + " z:"+this.z )
    }

    from_azel(az,el){
        let ca = cos(az/2)
        let sa = sin(az/2)
        let ce = cos(el/2)
        let se = sin(el/2)

        this.w = ce*ca
        this.x = se*ca
        this.y = se*sa
        this.z = ce*sa
    }

    to_azel(){
        let e = this.to_rpy()
        return e.to_azel()
    }

    multiply(quat1,quat2){
        let q0 = quat1.w
        let q1 = quat1.x
        let q2 = quat1.y
        let q3 = quat1.z
        
        let r0 = quat2.w
        let r1 = quat2.x
        let r2 = quat2.y
        let r3 = quat2.z

        this.w = r0*q0 - r1*q1 - r2*q2 - r3*q3
        this.x = r0*q1 + r1*q0 - r2*q3 + r3*q2
        this.y = r0*q2 + r1*q3 + r2*q0 - r3*q1 
        this.z = r0*q3 - r1*q2 + r2*q1 + r3*q0 
        this.normalize()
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

    to_rpy(){
        let roll = atan2(2*(this.w*this.x + this.y*this.z),1-2*(this.x*this.x + this.y*this.y))
        let pitch = -90 + 2 * atan2(sqrt(1 + 2*(this.w*this.y-this.x*this.z)),sqrt(1-2*(this.w*this.y-this.x*this.z)))
        let yaw = atan2(2*(this.w*this.z + this.x*this.y),1-2*(this.y*this.y + this.z*this.z))

        return new Eulers(roll,pitch,yaw)
    }

    from_rpy(roll, pitch, yaw){
        let sx = sin(roll/2)
        let cx = cos(roll/2)

        let sy = sin(pitch/2)
        let cy = cos(pitch/2)

        let sz = sin(yaw/2)
        let cz = cos(yaw/2)

        this.w = cx*cy*cz + sx*sy*sz
        this.x = sx*cy*cz - cx*sy*sz
        this.y = cx*sy*cz + sx*cy*sz
        this.z = cx*cy*sz - sx*sy*cz

        this.normalize()
    }
}

function try_q(_r,_p,_y,az){
    let q = new quaternion(0,0,0,0)
    q.from_rpy(_p,_p,_y)
    
    let q1 = new quaternion(0,0,0,0)
    q1.from_azel(az,0)
    
    q1.multiply(q,q1)
    let azel = q1.to_azel()

    print("az:"+ round(azel[0],3) + " el:"+ round(azel[1],3))
}

class Eulers{
    constructor(r,p,y){
        this.roll = r
        this.pitch = p
        this.yaw = y
    }

    to_azel(){
        let x = cos(this.yaw)*cos(this.pitch)
        let y = sin(this.yaw)*cos(this.pitch)
        let z = cos(this.yaw)*cos(this.pitch)

        let el = asin(sin(this.pitch)*cos(this.roll))
        let az = this.yaw + atan2(
            sin(this.roll) * cos(this.pitch),
            cos(this.roll) * cos(this.pitch)
        )

        return [az,el]
    }

    print(){
        console.log("roll:"+round(this.roll,3) +" pitch:"+round(this.pitch,3)  +" yaw:"+round(this.yaw,3))
    }
}

