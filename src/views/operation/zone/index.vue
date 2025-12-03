<script setup lang="ts">
import { getZone } from "@/views/operation/zone/utils/hook";
import { useRenderIcon } from "@/components/ReIcon/src/hooks";
import { hasPerms } from "@/utils/auth";
import { PureTableBar } from "@/components/RePureTableBar";
import { ref } from "vue";
import PureTable from "@pureadmin/table";
import Delete from "~icons/ep/delete";
import { getPickerShortcuts } from "@/utils/pickerShortcuts";
import Refresh from "~icons/ep/refresh";

defineOptions({
  name: "Zone"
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
  del,
  resetForm,
  handleCurrentChange,
  handleSizeChange
} = getZone();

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
      <el-form-item label="uid" prop="uid">
        <el-input
          v-model="form.uid"
          placeholder="请输入uid"
          clearable
          class="w-[180px]!"
        />
      </el-form-item>

      <el-form-item label="动态id" prop="zone_id">
        <el-input
          v-model="form.zone_id"
          placeholder="请输入动态id"
          clearable
          class="w-[180px]!"
        />
      </el-form-item>

      <el-form-item label="发布日期" prop="date">
        <el-date-picker
          v-model="form.date"
          :shortcuts="getPickerShortcuts()"
          value-format="YYYY-MM-DD"
          type="daterange"
          range-separator="至"
          start-placeholder="开始日期"
          end-placeholder="结束日期"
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
      title="动态列表"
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
            <el-popconfirm
              v-if="hasPerms('zone:del:btn') && row.status == 1"
              :title="`是否确认删除${row.id}的这条动态`"
              @confirm="del(row)"
            >
              <template #reference>
                <el-button
                  class="reset-margin"
                  link
                  type="primary"
                  :size="size"
                  :icon="useRenderIcon(Delete)"
                >
                  删除
                </el-button>
              </template>
            </el-popconfirm>
          </template>
        </pure-table>
      </template>
    </PureTableBar>
  </div>
</template>

<style scoped lang="scss"></style>
