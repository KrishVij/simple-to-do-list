function getData() {

		console.log("GOT THE DATA!!!");
}

function debounce(callback, wait) {

		let timeoutId = null;

		return (...args) => {

				clearTimeout(timeoutId);

				timeoutId = setTimeout(() => {
						callback.apply(this, args);
				}, wait);
		}
}

function throttle(callback, args) {

		
}
const debouncedGetData = debounce(getData, 10000);

// for (let i = 0; i < 5; i++) {

// 		console.log("ABOVE debouncedGetData()"); 
// 		debouncedGetData();
// 		console.log("BELOW debouncedGetData()"); 
// }

debouncedGetData();
