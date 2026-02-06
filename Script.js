let id = 0;
const addButton = document.querySelector(".AddButton");
const taskEnterField = document.querySelector(".taskEnterField");
// let taskObject = {};
const taskObjects = [];

function stylizeDiv(newDiv) {

		newDiv.style.display				= 'flex';
		newDiv.style.alignItems			= 'center';
		newDiv.style.justifyContent = 'space-between';
		newDiv.style.flexWrap       = 'wrap';
		newDiv.style.fontSize				= '20px';
		newDiv.style.padding				= '30px';
		newDiv.style.background			= 'grey';
		newDiv.style.marginBottom		= '20px';
		newDiv.style.width					= '330px';
		newDiv.style.marginTop			= '20px';
		newDiv.style.border					= '2px solid red';
}

function stylizeButtonWrapper(buttonWrapper) {

		buttonWrapper.style.display = 'flex';
		buttonWrapper.style.gap = '10px';
		
}

function editTask(newDiv, newContent, task) {

		if (newDiv.querySelector(".onEditClickCreateDiv")) return;
		const editContainer = document.createElement("div");
		editContainer.classList.add("onEditClickCreateDiv");

		editContainer.style.width = "100%";
		editContainer.style.display = "flex";
		editContainer.style.flexDirection = "column";
		editContainer.style.justifyContent = "space-between";
		
		newDiv.appendChild(editContainer);
		const editTaskFieldInput = document.createElement("input");
		editTaskFieldInput.type = "text";
		editTaskFieldInput.placeholder = "Edit your task...";
		editTaskFieldInput.classList.add("editedTaskField");

		const saveButton = document.createElement("button");
		saveButton.textContent = "Save";
		saveButton.style.background = "green";
		
		editContainer.appendChild(editTaskFieldInput);
		editContainer.appendChild(saveButton);
		saveButton.addEventListener("click", () => {

				// newDiv.removeChild(newContent);
				const editTask =  editContainer.querySelector(".editedTaskField").value.trim();
				if (!editTask) { return; }
				newContent.nodeValue = editTask;

				const taskObj = taskObjects.find(t => t.taskName === task);
				taskObj.taskName = editTask; 

				newDiv.removeChild(editContainer);
				// const editedTextNode = document.createTextNode(newContent);
				// newDiv.appendChild(editedTextNode);
				// newDiv.removeChild(newContent);
				// newDiv.appendChild(editedTask);
				// editContainer.removeChild(editTaskFieldInput);
				// editContainer.removeChild(editedTask);
				// newDiv.removeChild(editContainer);
		})
}

function deleteTask(newDiv) {

		newDiv.remove();
}

// function doneTask(taskObject, newDiv) {

// 		taskObject.completed = !taskObject.completed;

//     newDiv.classList.toggle("completed", taskObject.completed);
// }

function addTask() {

		const task = taskEnterField.value;
		if (!task.trim()) return;
		const exists = taskObjects.some( (t) => t.taskName === task );
		// let taskObject = taskObjects.find(t => t.taskName === task);

		if (!exists) {

				taskObjects.push ({
						id: id++,
						taskName: task,
						assigned: false,
						// completed: false,
				});
				
				// taskObjects.push(taskObject);

		}

		console.table(taskObjects);
		const newDiv = document.createElement("div");
		// newDiv.classList.add("Completed");
		const buttonWrapper = document.createElement("div");
		buttonWrapper.style.gap = "10px";
		stylizeDiv(newDiv);
		let newContent = document.createTextNode(task);
		newDiv.appendChild(newContent);

		const editButton = document.createElement("button");
		editButtonRefrence = editButton;
		editButton.style.background = 'green';
		const editButtonText = document.createTextNode("Edit");
		editButton.appendChild(editButtonText);
		editButton.addEventListener("click", () => {

				editTask(newDiv, newContent, task);
		});
		
		const deleteButton = document.createElement("button");
		deleteButton.style.background = 'red';
		const deleteButtonText = document.createTextNode("Delete");
		deleteButton.appendChild(deleteButtonText);
		deleteButton.addEventListener("click", () => {

				deleteTask(newDiv);
		});
		
		const doneButton = document.createElement("button");
		doneButton.style.background = 'black';
		doneButton.style.color = 'white';
		const doneButtonText = document.createTextNode("Done");
		doneButton.appendChild(doneButtonText);
		doneButton.addEventListener("click", () => {

				newDiv.classList.add("Completed");
				// doneTask(taskObject, newDiv);
		});
		
		stylizeButtonWrapper(buttonWrapper);
		buttonWrapper.appendChild(editButton);
		buttonWrapper.appendChild(deleteButton);
		buttonWrapper.appendChild(doneButton); 
		newDiv.appendChild(buttonWrapper);
		// newDiv.appendChild(deleteButton);

		for (const taskObject of taskObjects) {

				if (taskObject.taskName === task && taskObject.assigned === false) {

						const tasks = document.querySelector(".Tasks");
						tasks.appendChild(newDiv);
						taskObject.assigned = true;
						document.querySelector(".taskEnterField").value = "";
						// task = "";
						break;
				}
		}
}

taskEnterField.addEventListener("keydown", (event)=> {

		if (event.key === "Enter") {

				addTask();
		}
});


addButton.addEventListener("click", addTask);

// loadData();
// function loadData(){

// 		fetch('https://jsonplaceholder.typicode.com/todos?_limit=10')
// 				.then(response => response.json())
// 				.then(json => console.log(json))

// 		renderData();
// }
