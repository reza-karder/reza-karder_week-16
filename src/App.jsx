import styles from './App.module.css'
import CITIES from './cities.js'
import { useState } from 'react'

function findMatchingCities(query) {
	const normalizedQuery = query.toLowerCase().trim() || null
	return CITIES.filter((city) => city.toLowerCase().startsWith(normalizedQuery))
}

function App() {
	const [query, setQuery] = useState('')
	const [activeCityIndex, setActiveCityIndex] = useState(0)

	const matchingCities = findMatchingCities(query)
	const activeCity = matchingCities[activeCityIndex]
	const inlineSuggestText = query + (activeCity?.slice(query.trim().length) || '')
	const isDropDownOpen = query.trim() !== activeCity && matchingCities.length > 0

	const handleKeyDown = (event) => {
		const { key } = event
		if (!isDropDownOpen) return

		if (key === 'Enter') {
			handleSelect(activeCity)
		}

		if (key === 'ArrowUp') {
			navigateUp()
		}

		if (key === 'ArrowDown') {
			navigateDown()
		}
	}

	const navigateDown = () => {
		setActiveCityIndex((prevIndex) =>
			prevIndex === matchingCities.length - 1 ? prevIndex : prevIndex + 1
		)
	}

	const navigateUp = () => {
		setActiveCityIndex((prevIndex) => (prevIndex === 0 ? prevIndex : prevIndex - 1))
	}

	const handleChange = (event) => {
		setQuery(event.target.value)
		setActiveCityIndex(0)
	}

	const handleSelect = (city) => {
		setQuery(city)
		setActiveCityIndex(0)
	}

	return (
		<div className={styles.container}>
			<div className={styles.input_group}>
				<div className={styles.input_wrapper}>
					{query.trim() && <p className={styles.inline_suggest}>{inlineSuggestText}</p>}
					<input
						type="text"
						className={styles.input}
						placeholder="Search for city..."
						onChange={handleChange}
						value={query}
						onKeyDown={handleKeyDown}
					/>
				</div>

				{isDropDownOpen && (
					<Dropdown
						activeCity={activeCity}
						matchingCities={matchingCities}
						onSelect={handleSelect}
					/>
				)}
			</div>
		</div>
	)
}

function Dropdown({ onSelect, activeCity, matchingCities }) {
	return (
		<div className={styles.dropdown}>
			<ul className={styles.list}>
				{matchingCities.map((city) => (
					<li
						key={city}
						onClick={() => onSelect(city)}
						className={`${styles.city} ${city === activeCity ? styles.active : ''}`}
					>
						{city}
					</li>
				))}
			</ul>
		</div>
	)
}

export default App
