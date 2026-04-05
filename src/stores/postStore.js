import { computed, ref } from "vue"
import { getPostListAPI } from "@/apis/post"
import { defineStore } from "pinia"

export const usePostStore = defineStore('postStore', () => {
    const postList = ref([])
    const getPost = async () => {
        const res = await getPostListAPI()
        postList.value = res.data.list
    }
    const getPostCount = computed(() => postList.value.length)
    return {
        postList,
        getPost,
        getPostCount
    }
}
)