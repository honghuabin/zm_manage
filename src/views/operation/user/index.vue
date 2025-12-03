<script setup lang="ts">
import { getUser } from "@/views/operation/user/utils/hook";
import { useRenderIcon } from "@/components/ReIcon/src/hooks";
import { hasPerms } from "@/utils/auth";
import { getPickerShortcuts } from "@/utils/pickerShortcuts";
import EditPen from "~icons/ep/edit-pen";
import { PureTableBar } from "@/components/RePureTableBar";
import { ref } from "vue";
import PureTable from "@pureadmin/table";
import Refresh from "~icons/ep/refresh";
import { status } from "@/views/operation/user/utils/enums";

defineOptions({
  name: "User"
});
const tableRef = ref();
const formRef = ref();
const {
  form,
  loading,
  dataList,
  columns,
  pagination,
  onSearch,
  resetForm,
  openDialog,
  sendDialog,
  handleCurrentChange,
  handleSizeChange
} = getUser();

function onFullscreen() {
  // 重置表格高度
  tableRef.value.setAdaptive();
}
</script>

<template>
  <div class="main">
    <el-form
      ref="formRef"
      :inline="true"
      :model="form"
      class="search-form bg-bg_color w-full pl-8 pt-[12px] overflow-auto"
    >
      <el-form-item label="uid：" prop="uid">
        <el-input
          v-model="form.uid"
          placeholder="请输入uid"
          clearable
          class="w-[180px]!"
        />
      </el-form-item>
      <el-form-item label="uuid：" prop="uuid">
        <el-input
          v-model="form.uuid"
          placeholder="请输入uuid"
          clearable
          class="w-[180px]!"
        />
      </el-form-item>
      <el-form-item label="状态：" prop="status">
        <el-select
          v-model="form.status"
          placeholder="请选择"
          clearable
          class="w-[180px]!"
        >
          <el-option
            v-for="(item, index) in status"
            :key="index"
            :label="item.label"
            :value="index"
          />
        </el-select>
      </el-form-item>

      <el-form-item label="登录时间" prop="regDate">
        <el-date-picker
          v-model="form.regDate"
          :shortcuts="getPickerShortcuts()"
          value-format="YYYY-MM-DD"
          type="daterange"
          range-separator="至"
          start-placeholder="注册日期时间"
          end-placeholder="注册日期时间"
        />
      </el-form-item>

      <el-form-item>
        <el-button
          type="primary"
          :icon="useRenderIcon('ri/search-line')"
          :loading="loading"
          @click="onSearch"
        >
          搜索
        </el-button>
        <el-button :icon="useRenderIcon(Refresh)" @click="resetForm(formRef)">
          重置
        </el-button>
      </el-form-item>
    </el-form>

    <PureTableBar
      title="用户管理"
      :columns="columns"
      :isExpandAll="false"
      :tableRef="tableRef?.getTableRef()"
      @refresh="onSearch"
      @fullscreen="onFullscreen"
    >
      <template v-slot="{ size, dynamicColumns }">
        <pure-table
          ref="tableRef"
          adaptive
          :adaptiveConfig="{ offsetBottom: 45 }"
          align-whole="center"
          row-key="id"
          showOverflowTooltip
          table-layout="auto"
          :loading="loading"
          :size="size"
          :data="dataList"
          :columns="dynamicColumns"
          :header-cell-style="{
            background: 'var(--el-fill-color-light)',
            color: 'var(--el-text-color-primary)'
          }"
          :pagination="{ ...pagination, size }"
          @page-size-change="handleSizeChange"
          @page-current-change="handleCurrentChange"
        >
          <template #operation="{ row }">
            <el-button
              v-if="hasPerms('user:send:btn')"
              class="reset-margin"
              link
              type="primary"
              :size="size"
              @click="sendDialog(row)"
            >
              赠送
            </el-button>
            <el-button
              v-if="hasPerms('user:update:btn')"
              class="reset-margin"
              link
              type="primary"
              :size="size"
              :icon="useRenderIcon(EditPen)"
              @click="openDialog(row)"
            >
              更新
            </el-button>
          </template>
        </pure-table>
      </template>
    </PureTableBar>
  </div>
</template>

<style scoped lang="scss"></style>
