const addButton = document.querySelector(".AddButton");
const taskEnterField = document.querySelector(".taskEnterField");
const taskObjects = [];

function stylizeDiv(newDiv) {

		newDiv.style.display				= 'flex';
		newDiv.style.alignItems			= 'center';
		newDiv.style.justifyContent = 'space-between';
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

function addTask() {

		const task = document.querySelector(".taskEnterField").value;
		if (!task.trim()) return;
		const exists = taskObjects.some( (t) => t.taskName === task )

		if (!exists) {

				taskObjects.push({

						taskName: task,
						assigned: false,
				});

		}
		
		const newDiv = document.createElement("div");
		const buttonWrapper = document.createElement("div");
		buttonWrapper.style.gap = "10px";
		stylizeDiv(newDiv);
		const newContent = document.createTextNode(task);
		newDiv.appendChild(newContent);

		const editButton = document.createElement("button");
		editButtonRefrence = editButton;
		editButton.style.background = 'green';
		const editButtonText = document.createTextNode("Edit");
		editButton.appendChild(editButtonText);
		editButton.addEventListener("click", () => {

				const newInput = document.createElement("input");
				newInput.type = "text";
				newInput.placeholder = "Edit your current task...";
				newDiv.appendChild(newInput);
				newInput.classList.add("editedTaskField");
				const editButtonButTextIsSave = document.createTextNode("Save");
				editButton.removeChild(editButtonText);
				editButton.appendChild(editButtonButTextIsSave);
				const editedTask = document.querySelector(".editedTaskField").value;
				
		});

		const deleteButton = document.createElement("button");
		deleteButton.style.background = 'red';
		const deleteButtonText = document.createTextNode("Delete");
		deleteButton.appendChild(deleteButtonText);

		const doneButton = document.createElement("button");
		doneButton.style.background = 'black';
		doneButton.style.color = 'white';
		const doneButtonText = document.createTextNode("Done");
		doneButton.appendChild(doneButtonText);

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

