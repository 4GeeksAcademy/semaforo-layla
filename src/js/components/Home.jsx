import React, {useState} from "react";


//include images into your bundle


//create your first component

const Home = () => {

	const [activo, setActivo] = useState ("")
	const colorActivo = (color)=> {
		setActivo(color)
	}


	return (

	<>

		<div className="semaforo">
		<div className="box">
			<div className="container">
				<span className= {activo === "rojo" ? "rojo rojo-activo" : "rojo"} onClick={()=> colorActivo("rojo")}></span>
				<span className= {activo === "amarillo" ? "amarillo amarillo-activo" : "amarillo"} onClick={()=> colorActivo("amarillo")}></span>
				<span className= {activo === "verde" ? "verde verde-activo" : "verde"} onClick={()=> colorActivo("verde")}></span>
			</div>
		</div>
		</div>
	</>
	);	
}
//


export default Home;