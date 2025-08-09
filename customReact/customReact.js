function customRender(reactElement, container) {
    const doElement = document.createElement(reactElement.type)
    domElement.innerHTML = reactElement.Children
    domElement.setAttribute('href', reactElement.props.href)
    domElement.setAttribute('target', reactElement.props.target)
    container.appendChild(domElement)
}
const reactElement = {
    types: 'a',
    props: {
        href: 'https://google.com',
        target: '_blank'
    }

    children: 'click me to vist google'
}
const mainContainer = document.querySelector('#root')

customRender(reactElement, mainContainer)