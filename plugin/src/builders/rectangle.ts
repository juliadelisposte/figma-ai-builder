export function createRectangle(element: any) {

    const rect = figma.createRectangle();

    rect.resize(element.width, element.height);

    rect.x = element.x;
    rect.y = element.y;

    rect.fills = [
        {
            type: "SOLID",
            color: element.color
        }
    ];

    figma.currentPage.appendChild(rect);

}