# Eulers and Quaternions
## What is it?
- A converter between eulers and quaternions, with angle addition

## How to use:
### creation
    - let q = new quaternion(roll,pitch,yaw)
### adding angles
    - q.addEuler(roll,pitch, yaw)

### printing quaternion
    - q.print()    

### returning euler angle
    - let euler = q.to_rpy()

### printing euler angles
    - euler.print()
