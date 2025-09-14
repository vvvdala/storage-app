import { useState } from "react";
import {
    CDBSidebar,
    CDBSidebarContent,
    CDBSidebarFooter,
    CDBSidebarHeader,
    CDBSidebarMenu,
    CDBSidebarMenuItem,
} from 'cdbreact';
import { NavLink } from 'react-router-dom';

function Sidebar() {
    const role = localStorage.getItem('role');
    const menuItems = [
        <NavLink key="/products" exact to="/products" activeClassName="activeClicked">
            <CDBSidebarMenuItem icon="home">Головна</CDBSidebarMenuItem>
        </NavLink>,
        <NavLink key="/add-product" exact to="/add-product" activeClassName="activeClicked">
            <CDBSidebarMenuItem icon="plus-square">Додати товар</CDBSidebarMenuItem>
        </NavLink>,
        <NavLink key="/add-storage" exact to="/add-storage" activeClassName="activeClicked">
            <CDBSidebarMenuItem icon="warehouse">Додати склад</CDBSidebarMenuItem>
        </NavLink>,
        <NavLink key="/add-supplier" exact to="/add-supplier" activeClassName="activeClicked">
            <CDBSidebarMenuItem icon="truck">Додати постачальника</CDBSidebarMenuItem>
        </NavLink>,
    ];

    if (role === "Admin") {
        menuItems.push(
            <NavLink key="/admin-users" exact to="/admin-users" activeClassName="activeClicked">
                <CDBSidebarMenuItem icon="user">Користувачі</CDBSidebarMenuItem>
            </NavLink>
        );
    }

    return (
        <div className="sidebar">
            <CDBSidebar textColor="#fff" backgroundColor="#333">
                <CDBSidebarHeader prefix={<i className="fa fa-bars fa-large"></i>}>
                    <a href="/" className="text-decoration-none" style={{ color: 'inherit' }}>
                        UKRFOOD
                    </a>
                </CDBSidebarHeader>

                <CDBSidebarContent className="sidebar-content">
                    <CDBSidebarMenu>
                        {menuItems}
                    </CDBSidebarMenu>
                </CDBSidebarContent>
               
            </CDBSidebar>
        </div>
    );
}

export default Sidebar;