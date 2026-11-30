package com.bayun.stubs;

import java.util.ArrayList;

/**
 * Stub class for Group - Group features not yet available in new SDK
 * TODO: Implement when Group API is added to new SDK
 */
public class Group {
    public String id;
    public String groupId;
    public String name;
    public String groupName;
    public String groupKey;
    public String groupType;
    public String creatorCompanyName;
    public String creatorCompanyEmployeeId;
    public ArrayList<GroupMember> groupMembers;
    
    public String getId() {
        return id != null ? id : groupId;
    }
    
    public void setId(String id) {
        this.id = id;
        this.groupId = id;
    }
    
    public String getName() {
        return name != null ? name : groupName;
    }
    
    public void setName(String name) {
        this.name = name;
        this.groupName = name;
    }
}

