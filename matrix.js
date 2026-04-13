class Matrix{
    constructor(arr){
        this.grid = arr;
        this.rows = this.grid.length;
        this.cols = this.grid[0].length;
    }
    add(m2obj){
        let m2 = m2obj.grid
        let rows = m2.length;
        let cols = m2[0].length
        if(this.rows != rows) return null
        if(this.cols != this.cols) return null

        let res = Array.from({ length: rows }, () => Array(cols).fill(0));
        for(let r = 0; r < rows; r++){
            for(let c = 0; c < cols; c++){
                res[r][c] = this.grid[r][c] + m2[r][c] 
            }
        }

        return res;
    }

    sub(m2obj){
        let m2 = m2obj.grid
        let rows = m2.length;
        let cols = m2[0].length
        if(this.rows != rows) return null
        if(this.cols != this.cols) return null

        let res = Array.from({ length: rows }, () => Array(cols).fill(0));
        for(let r = 0; r < rows; r++){
            for(let c = 0; c < cols; c++){
                res[r][c] = this.grid[r][c] - m2[r][c] 
            }
        }

        return res;
    }

    mult(m2obj){
        let m2 = m2obj.grid
        let rows = m2.length;
        let cols = m2[0].length;
        console.log(rows +":"+cols)
        if(this.cols != rows) return null

        let res = Array.from({ length: rows }, () => Array(cols).fill(0));
        for(let r = 0; r < rows; r++){
            for(let c = 0; c < cols; c++){
               let sum = 0;
                for(let i = 0; i < this.rows; i++){
                    sum += this.grid[r][i] * m2[i][c]
                }
                res[r][c] = sum;
            }
        }

        return res;
    }
}

function YawMatrix(yaw){
        let sa = sin(yaw)
        let ca = cos(yaw)
        return new Matrix([
            [ca,-sa,0]
            [sa, ca,0]
            [0 ,0,  1]
        ])
    }
    
function PitchMatrix(pitch){
        let sa = sin(pitch)
        let ca = cos(pitch)
        return new Matrix([
            [ca, 0,sa]
            [0,  1, 0]
            [-sa,0,ca]
        ])
    }

function RollMatrix(roll){
        let sa = sin(roll)
        let ca = cos(roll)
        return new Matrix([
            [1, 0,  0]
            [0,ca,-sa]
            [0 ,sa,ca]
        ])
    }