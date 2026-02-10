import { useState } from "react";
import Form from "./components/Form";
import Logo from "./components/Logo";
import PackingList from "./components/PackingList";
import Stats from "./components/Stats";

export default function App() {
	const [items, setItems] = useState([]);

	const handleAddItems = (item) => {
		setItems((items) => [...items, item]);
	};

	const handleDeleteItem = (id) => {
		setItems((items) => items.filter((item) => item.id !== id));
	};

	const handleToggleItem = (id) => {
		setItems((items) =>
			items.map((item) =>
				item.id === id ? { ...item, packed: !item.packed } : item,
			),
		);
	};

	const handleClearList = () => {
		const confirmed = window.confirm(
			"Are you sore you want to delete all items?",
		);

		if (confirmed) setItems([]);
	};

	return (
		<div className="app">
			<Logo />
			<Form onAddItems={handleAddItems} />
			<PackingList
				onToggleItem={handleToggleItem}
				onDeleteItem={handleDeleteItem}
				items={items}
				onClearList={handleClearList}
			/>
			<Stats items={items} />
		</div>
	);
}
