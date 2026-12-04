export class ProjectView {
  constructor(section, catalog) {
    this.catalog = catalog
    this.buttons = section.querySelectorAll('[data-category]')
    this.list = section.querySelector('.project-list')
    this.template = section.querySelector('template')
    this.status = section.querySelector('[role="status"]')

    for (const button of this.buttons) {
      button.addEventListener('click', () => {
        if (this.catalog.setFilter(button.dataset.category)) this.render()
      })
    }
    this.render()
  }

  render() {
    const projects = this.catalog.getVisibleProjects()
    this.list.replaceChildren(...projects.map(project => this.createCard(project)))
    for (const button of this.buttons) {
      button.setAttribute('aria-pressed', String(button.dataset.category === this.catalog.filter))
    }
    this.status.textContent = projects.length ? projects.length + '개 프로젝트' : '표시할 프로젝트가 없습니다.'
  }

  createCard(project) {
    const card = this.template.content.firstElementChild.cloneNode(true)
    card.querySelector('small').textContent = project.category + ' 프로젝트'
    card.querySelector('h3').textContent = project.title
    card.querySelector('p').textContent = project.description
    const link = card.querySelector('a')
    link.href = project.url
    link.setAttribute('aria-label', project.title + ' 프로젝트 보기')

    const gallery = card.querySelector('.game-shots')
    for (const image of project.images) {
      const photo = document.createElement('img')
      photo.src = import.meta.env.BASE_URL + 'art/' + image.file
      photo.alt = image.alt
      photo.loading = 'lazy'
      gallery.append(photo)
    }
    if (!project.images.length) gallery.remove()
    return card
  }
}
