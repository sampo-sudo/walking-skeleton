import { browser } from '$app/environment';

const CKEY = "community";
let initialCommunities = [];

if (browser && localStorage.getItem(CKEY) != null){
    initialCommunities = JSON.parse(localStorage.getItem(CKEY));
}

let communityState = $state(initialCommunities);

const saveCommunities = () => {
    localStorage.setItem(CKEY, JSON.stringify(communityState))
}

const useCommunityState = () => {
    return {
        get communities() {
            return communityState;
        },
        getOne: (id) => {
            return communityState.find((c) => c.id === id);
        },
        addCommunity: (c_name, c_description) => {
            communityState.push({
                id: communityState.length + 1,
                name: c_name,
                description: c_description
            });
            saveCommunities();
        },
        deleteCommunity: (id) => {
            communityState = communityState.filter((c) => c.id !== id)
            saveCommunities();
        },
    };
};

export { useCommunityState };
