/* массив точек пути будет иметь следующий вид:
  [
    {x: координата, y: координата},
    {x: координата, y: координата},
    ...
  ]
*/

// создаем массив точек, расположенных буквой "Трёхлистной розой"
function createPath() {
    const svg = d3.select("svg")
    const width = svg.attr("width")
    const height = svg.attr("height")

    let data = [];
    data.push({x: width - 50, y: 50});
    data.push({x: 50, y: 50});
    data.push({x: 50, y: width / 2 - 50});
    data.push({x: height - 50, y: width / 2 - 50});
    data.push({x: height - 50, y: width - 50});
    data.push({x: 50, y: width - 50});

    return data
}

const drawPath = () => {
    // создаем массив точек
    const dataPoints = createPath();

    const line = d3.line()
        .x((point) => point.x)
        .y((point) => point.y);
    const svg = d3.select("svg")
    // создаем путь на основе массива точек
    const path = svg.append('path')
        .attr('d', line(dataPoints))
        .attr('stroke', 'black')
        .attr('stroke-dasharray', '10')
        .attr('fill', 'none');

    return path;
}

function translateAlong(path) {
    const length = path.getTotalLength();
    return function() {
        const scaleXInterp = d3.interpolateNumber(d3.select("#mx").property("value"), d3.select("#max_mx").property("value"));
        const scaleYInterp = d3.interpolateNumber(d3.select("#my").property("value"), d3.select("#max_my").property("value"));
        const rotateInterp = d3.interpolateNumber(d3.select("#angle").property("value"), d3.select("#max_angle").property("value"));
        return function(t) {
            const {x, y} = path.getPointAtLength(t * length);
            const currentScaleX = scaleXInterp(t);
            const currentScaleY = scaleYInterp(t);
            const currentRotate = rotateInterp(t);
            return `translate(${x},${y})
                    scale(${currentScaleX},
                        ${currentScaleY})
                    rotate(${currentRotate})`;
        }
    }
}