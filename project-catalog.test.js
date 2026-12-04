import test from 'node:test'
import assert from 'node:assert/strict'
import { ProjectCatalog, projects } from './src/project-catalog.js'

test('팀과 개인을 번갈아 조회한 뒤 전체 목록의 순서가 복원된다', () => {
  const catalog = new ProjectCatalog(projects)
  for (const [filter, titles] of [
    ['전체', ['포트폴리오 페이지', 'Catch Recycling Game']],
    ['팀', ['Catch Recycling Game']],
    ['개인', ['포트폴리오 페이지']],
    ['전체', ['포트폴리오 페이지', 'Catch Recycling Game']]
  ]) {
    assert.equal(catalog.setFilter(filter), true)
    assert.deepEqual(catalog.getVisibleProjects().map(project => project.title), titles)
  }
})

test('잘못된 요청을 거부하고 직전 결과를 유지한다', () => {
  const catalog = new ProjectCatalog(projects)
  catalog.setFilter('팀')
  const before = catalog.getVisibleProjects()
  assert.equal(catalog.setFilter('수상'), false)
  assert.equal(catalog.filter, '팀')
  assert.deepEqual(catalog.getVisibleProjects(), before)
})

test('빈 목록에서 필터를 선택해도 결과는 비어 있다', () => {
  const catalog = new ProjectCatalog([])
  assert.equal(catalog.filter, '전체')
  catalog.setFilter('개인')
  assert.deepEqual(catalog.getVisibleProjects(), [])
})

test('개인 프로젝트 한 건을 추가한 데이터에서도 같은 필터가 동작한다', () => {
  const extra = { ...projects[0], title: '연습 프로젝트' }
  const catalog = new ProjectCatalog([...projects, extra])
  catalog.setFilter('개인')
  assert.deepEqual(catalog.getVisibleProjects(), [projects[0], extra])
  catalog.setFilter('팀')
  assert.deepEqual(catalog.getVisibleProjects(), [projects[1]])
})
