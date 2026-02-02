const addButton = document.querySelector(".AddButton");

const taskObjects = [];

addButton.addEventListener("click", () => {

		const task = document.querySelector(".taskEnterField").value;

		const exists = taskObjects.some( (t) => t.taskName === task )

		if (!exists) {

				taskObjects.push({

						taskName: task,
						assigned: false,
				});

		}
		
		const newDiv = document.createElement("div");
		const newContent = document.createTextNode(task);

		newDiv.appendChild(newContent);

		for (const taskObject of taskObjects) {

				if (taskObject.taskName === task && taskObject.assigned === false) {

						const tasks = document.querySelector(".Tasks");
						tasks.appendChild(newDiv);
						taskObject.assigned = true;
						break;
				}
		}
})
