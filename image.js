// создаем изображение смайлик
// рисуем его относительно точки (0, 0)
function drawSmile(svg) {

    let smile = svg.append("g")
        .style("stroke", "brown")
        .style("stroke-width", 2)
        .style("fill", "brown");
    //лицо

    smile.append("circle")
        .attr("cx", 0)
        .attr("cy", 0)
        .attr("r", 50)
        .style("fill", "yellow");
    //левый глаз 

    smile.append("circle")
        .attr("cx", -20)
        .attr("cy", -10)
        .attr("r", 5);
    //правый глаз

    smile.append("circle")
        .attr("cx", 20)
        .attr("cy", -10)
        .attr("r", 5);
    // улыбка

    let arc = d3.arc()
        .innerRadius(35)
        .outerRadius(35);

    smile.append("path")
        .attr("d", arc({startAngle: Math.PI /3 * 2, endAngle: Math.PI/3 * 4}))
        .style("stroke", "brown")

    return smile
}

const drawBear = (svg) => {

    let bear = svg.append("g");

    // морда
    bear.append("circle")
        .attr("r", 50)
        .style("fill", "#A86659")
        .style("stroke", "orange");

    // уши
    bear.append("circle")
        .attr("cx", -38)
        .attr("cy", -38)
        .attr("r", 20)
        .style("fill", "#A86659");
    bear.append("circle")
        .attr("cx", 38)
        .attr("cy", -38)
        .attr("r", 20)
        .style("fill", "#A86659")

    bear.append("circle")
        .attr("cx", 42)
        .attr("cy", -42)
        .attr("r", 10)
        .style("fill", "#C7BBB9");

    bear.append("circle")
        .attr("cx", -42)
        .attr("cy", -42)
        .attr("r", 10)
        .style("fill", "#C7BBB9");

    // морда
    bear.append("ellipse")
        .attr("cx", 0)
        .attr("cy", 10)
        .attr("rx", 25)
        .attr("ry", 20)
        .attr("fill", "white");

    bear.append("ellipse")
        .attr("cx", 0)
        .attr("cy", 1)
        .attr("rx", 7)
        .attr("ry", 5)
        .attr("fill", "black");

    bear.append("circle")
        .attr("cx", -16)
        .attr("cy", -15)
        .attr("r", 5)
        .style("fill", "black");

    bear.append("circle")
        .attr("cx", -14)
        .attr("cy", -15)
        .attr("r", 2)
        .style("fill", "white");

    bear.append("circle")
        .attr("cx", 16)
        .attr("cy", -15)
        .attr("r", 5)
        .style("fill", "black");

    bear.append("circle")
        .attr("cx", 14)
        .attr("cy", -15)
        .attr("r", 2)
        .style("fill", "white");


    return bear;
}