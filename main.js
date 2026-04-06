d3.select(document).on("DOMContentLoaded", function() {
    const width = 600;
    const height = 600;
    const svg = d3.select("svg")
        .attr("width", width)
        .attr("height", height) ;

    const dataForm = d3.select('#setting');
    const drawButton = dataForm.select('input[value="Анимировать"]');
    const deleteButton = dataForm.select('input[value="Очистить"]');

    fillForm(dataForm);

    drawButton.on("click", () => {
        runAnimation();
    });

    deleteButton.on("click", () => {
        svg.selectAll("*").remove();
    });

})

const fillForm = (dataForm) => {

    const fieldProperty = [
        {name : "mx", value : "1"},
        {name : "my", value : "1"},
        {name : "angle", value : "180"}
    ];

    dataForm.selectAll(".fields label")
        .append("label")
        .attr('class','inputTO')
        .text('до: ')
        .append('input')
        .attr('id', (d,i) => `max_${fieldProperty[i].name}`)
        .attr('value', (d,i) => `${fieldProperty[i].value}`)
        .attr('type', 'number')
        .attr('max', '600')
        .attr('min', '0')
}

const runAnimation = () => {
    const svg = d3.select("svg")
    let pict =  drawBear(svg);
    let path = drawPath();

    const startPoint = path.node().getPointAtLength(0);

    pict.attr("transform", `translate(${startPoint.x}, ${startPoint.y}),
                            scale(${d3.select("#mx").property("value")}, ${d3.select("#my").property("value")}),
                            rotate(${d3.select("#angle").property("value")}) `)

        .transition()
        .ease(d3.easeLinear)
        .duration(d3.select("#animationTime").property("value") * 1000)
        .attrTween('transform', translateAlong(path.node()));
}