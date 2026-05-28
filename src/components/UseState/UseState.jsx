import { useState } from "react";
import './UseState.css';

function UseState() {

	const [count, setCount] = useState(0);
	const [isOpen, setIsOpen] = useState(false);
	const [activeItem, setActiveItem] = useState(null);

	function toggleLoad() {
		setIsOpen((prev) => !prev);
	};

	function handleMouseEnter(item) {
		setActiveItem(item);
	};

	function handleMouseLeave() {
		setActiveItem(null);
	};

	console.log("activeItem - " + activeItem);

	return (
		<>
			{isOpen && <span onClick={toggleLoad} className="cross">&times;</span>}
			{!isOpen && <button onClick={toggleLoad}>Начать</button>}


			{isOpen && <>
				<h1>Vite + React = {count >= 3 ? "Love" : ""}</h1>

				<div className="logo-container">
					<img src="/vite.svg" onMouseEnter={() => handleMouseEnter("vite")} onMouseLeave={handleMouseLeave} className={`logo ${count >= 1 || activeItem === "vite" ? "active" : null}`} alt="Vite logo" />
					<p>+</p>
					<img src="/react.svg" onMouseEnter={() => handleMouseEnter("react")} onMouseLeave={handleMouseLeave} className={`logo ${count >= 2 || activeItem === "react" ? "active" : null}`} alt="React logo" />
					<p>=</p>
					<img src="/love.svg" onMouseEnter={() => handleMouseEnter("love")} onMouseLeave={handleMouseLeave} className={`logo ${count >= 3 || activeItem === "love" ? "active" : null}`} alt="Love logo" />
				</div>

				<hr />

				<div className="card">
					<p className="count-paragraph">count is {count}</p>
					<div className="increment-buttons">
						<button onClick={() => setCount((count) => count + 1)}>+1</button>
						<button onClick={() => setCount((count) => count - 1)}>-1</button>
						<button onClick={() => setCount(0)}>Reset</button>
					</div>
				</div>
			</>}
		</>
	);
}

export default UseState;
