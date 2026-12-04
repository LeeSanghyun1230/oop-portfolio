export const projects = [
  {
    title: '포트폴리오 페이지',
    category: '개인',
    description: '제가 배우는 기술과 참여한 프로젝트를 소개하는 개인 웹사이트입니다. 화면 구성을 기획하고 섹션 이동과 반응형 레이아웃을 구현했습니다.',
    url: 'https://github.com/LeeSanghyun1230/LeeSanghyun1230.github.io',
    images: []
  },
  {
    title: 'Catch Recycling Game',
    category: '팀',
    description: '15조 엔트리 팀원들과 만든 Java 게임입니다. 게임 개발에 필요한 기술을 조사하고 팀원들과 함께 게임 코드를 작성했습니다.',
    url: 'https://github.com/LeeSanghyun1230/Catch-Recycling-Game',
    images: [
      { file: 'game-quiz.png', alt: '분리수거 부활 퀴즈 화면' },
      { file: 'game-play.png', alt: '떨어지는 재활용품을 수거하는 게임 화면' },
      { file: 'game-choose.png', alt: '쓰레기 종류별 캐릭터 선택 화면' }
    ]
  }
]

export class ProjectCatalog {
  #projects
  #filter = '전체'

  constructor(projects) {
    this.#projects = [...projects]
  }

  get filter() {
    return this.#filter
  }

  setFilter(category) {
    if (!['전체', '개인', '팀'].includes(category)) return false
    this.#filter = category
    return true
  }

  getVisibleProjects() {
    return this.#projects.filter(project =>
      this.#filter === '전체' || project.category === this.#filter
    )
  }
}
