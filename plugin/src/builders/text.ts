export async function createText(element: any) {
  await figma.loadFontAsync({
    family: "Inter",
    style: "Regular",
  });

  const text = figma.createText();

  text.characters = element.text;

  text.x = element.x;
  text.y = element.y;

  text.fontSize = element.fontSize ?? 24;

  figma.currentPage.appendChild(text);
}