let estado= 0
const cores = ['#ff2222','#ffcc00','#00cc44']
const luzes = ['vermelho','amarelo','verde']
 
function mudarCor(){
    document.getElementById(luzes[estado]).style.background = '#3a3a3a'
    estado = (estado + 1 )% 3;
    document.getElementById(luzes[estado]).style.background = (cores[estado])
 
}
document.getElementById('vermelho').style.background = (cores[0])