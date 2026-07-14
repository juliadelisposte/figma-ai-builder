import { createRectangle } from "./builders/rectangle";
import { createText } from "./builders/text";

export default async function () {

    const data = {
        elements: [
            {
                type: "text",
                text: "Dashboard",
                x: 100,
                y: 40,
                fontSize: 36
            },
            {
                type: "rectangle",
                x: 100,
                y: 100,
                width: 300,
                height: 120,
                color: {
                    r: 1,
                    g: 0,
                    b: 0
                }
            },
            {
                type: "rectangle",
                x: 500,
                y: 200,
                width: 200,
                height: 200,
                color: {
                    r: 0,
                    g: 1,
                    b: 0
                }
            }
        ]
    };

    for (const element of data.elements) {

        switch (element.type) {

            case "rectangle":
                createRectangle(element);
                break;

            case "text":
                await createText(element);
                break;

        }

    }

    figma.closePlugin("Interface criada!");

}