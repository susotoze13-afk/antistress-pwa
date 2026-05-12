import { createRouter, createRoute, createRootRoute, Outlet } from '@tanstack/react-router'
import BottomNavBar from '@/components/BottomNavBar'
import Home from '@/pages/Home/Home'
import Sos from '@/pages/Sos/Sos'
import Sleep from '@/pages/Sleep/Sleep'
import DiaryList from '@/pages/Diary/DiaryList'
import DiaryEditor from '@/pages/Diary/DiaryEditor'
import Report from '@/pages/Report/Report'
import Crisis from '@/pages/Crisis/Crisis'
import Tracker from '@/pages/Tracker/Tracker'

const rootRoute = createRootRoute({
  component: () => (
    <div className="max-w-[520px] mx-auto min-h-screen flex flex-col bg-bg">
      <main className="flex-1 pb-16"><Outlet /></main>
      <BottomNavBar />
    </div>
  ),
})

const homeRoute = createRoute({ getParentRoute: () => rootRoute, path: '/', component: Home })
const sosRoute = createRoute({ getParentRoute: () => rootRoute, path: '/sos', component: Sos })
const sleepRoute = createRoute({ getParentRoute: () => rootRoute, path: '/sleep', component: Sleep })
const diaryRoute = createRoute({ getParentRoute: () => rootRoute, path: '/diary', component: DiaryList })
const diaryNewRoute = createRoute({ getParentRoute: () => rootRoute, path: '/diary/new', component: DiaryEditor })
const reportRoute = createRoute({ getParentRoute: () => rootRoute, path: '/report', component: Report })
const crisisRoute = createRoute({ getParentRoute: () => rootRoute, path: '/crisis', component: Crisis })
const trackerRoute = createRoute({ getParentRoute: () => rootRoute, path: '/tracker', component: Tracker })

const routeTree = rootRoute.addChildren([homeRoute, sosRoute, sleepRoute, diaryRoute, diaryNewRoute, reportRoute, crisisRoute, trackerRoute])

export const router = createRouter({ routeTree })

declare module '@tanstack/react-router' {
  interface Register { router: typeof router }
}
