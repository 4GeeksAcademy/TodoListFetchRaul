import React from "react";
import Todolist from "./Todolist"; 

const Home = () => {
	return (
		<div className="text-center mt-5">
			<h1 className="display-4 text-primary mb-4">Mi Gestor de Tareas</h1>
			
			<Todolist />

			<footer className="footer mt-auto py-3 bg-light fixed-bottom">
				<p className="text-muted">
					Proyecto TodoList con Fetch
				</p>
			</footer>
		</div>
	);
};

export default Home;