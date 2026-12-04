// modules/fillTemplate.js
export default function fillTemplate(template, pet) {
  let output = template.replace(/\{\{ID\}\}/g, pet.id);
  output = output.replace(/\{\{NAME\}\}/g, pet.name);
  output = output.replace(/\{\{DESCRIPTION\}\}/g, pet.description); 
  output = output.replace(/\{\{CATEGORY\}\}/g, pet.category);
  output = output.replace(/\{\{PRICE\}\}/g, Number(pet.price).toFixed(2));
  output = output.replace(/\{\{PHOTO\}\}/g, pet.photo);

  return output;
}